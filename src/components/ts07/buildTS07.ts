import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  makeBadgeTexture,
  makeFadeAlpha,
  makeKeyboardFaceTexture,
  makeLaserLabelTexture,
  makeLensDepthTexture,
  makeLensRingTexture,
  makeModelPlateTexture,
  makeNavTexture,
  makeRadialTexture,
  makeScreenTexture,
} from "./textures";

/**
 * Procedural model of a Leica FlexLine TS07 manual total station on a Leica-style tripod.
 * Units: ~1 unit = 100 mm. Instrument local y = 0 at the tribrach base plate, +z = front (keyboard / objective).
 *
 * Hierarchy: root
 *   ├─ tripod (red head + yellow legs fading downward)          – static
 *   ├─ tribrach (green base plate, 3 leveling screws, plummet)   – static
 *   └─ alidade (green U-standard, handle, keyboards, knobs)     – rotates about Y
 *        └─ telescope (white housing, objective, collimator)    – tilts about X (trunnion axis)
 */

export const TS07_COLORS = {
  green: "#98cc90", // Leica mint/pastel green
  greenDeep: "#86b97f",
  white: "#e4e7e7", // light grey/white telescope + keyboard plastics
  panel: "#d2d6d6",
  darkGrey: "#3a3f41",
  rubber: "#24282a",
  keyDark: "#4d5354",
  keyLight: "#d3d7d6",
  red: "#d1121b",
  tripodRed: "#c5161f",
  tripodYellow: "#f2cd1c",
  metal: "#a7abae",
};

type Disposable = { dispose: () => void };

/** Knurled knob geometry: cylinder along Y whose rim is ribbed. */
function knurledCylinder(r: number, h: number, ribs = 28) {
  const g = new THREE.CylinderGeometry(r, r, h, ribs * 2, 1);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const rad = Math.hypot(v.x, v.z);
    if (Math.abs(rad - r) < 1e-4) {
      const a = Math.atan2(v.z, v.x);
      const k = Math.cos(a * ribs) > 0 ? 1 : 0.93;
      pos.setXYZ(i, v.x * k, v.y, v.z * k);
    }
  }
  g.computeVertexNormals();
  return g;
}

/** Disc with rounded edge via lathe (axis Y, from y=0 to y=h). */
function roundedDisc(r: number, h: number, edge: number, seg = 64) {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0)];
  const steps = 6;
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - edge + Math.cos(a) * edge, edge + Math.sin(a) * edge));
  }
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - edge + Math.cos(a) * edge, h - edge + Math.sin(a) * edge));
  }
  pts.push(new THREE.Vector2(0, h));
  return new THREE.LatheGeometry(pts, seg);
}

/** Rounded triangle shape (in XY), corners at radius R and given start angle. */
function roundedTriangle(R: number, corner: number, startAngle: number) {
  const s = new THREE.Shape();
  const P = [0, 1, 2].map((i) => {
    const a = startAngle + (i / 3) * Math.PI * 2;
    return new THREE.Vector2(Math.cos(a) * R, Math.sin(a) * R);
  });
  for (let i = 0; i < 3; i++) {
    const prev = P[(i + 2) % 3];
    const cur = P[i];
    const next = P[(i + 1) % 3];
    const a = cur.clone().add(prev.clone().sub(cur).setLength(corner));
    const b = cur.clone().add(next.clone().sub(cur).setLength(corner));
    if (i === 0) s.moveTo(a.x, a.y);
    else s.lineTo(a.x, a.y);
    s.quadraticCurveTo(cur.x, cur.y, b.x, b.y);
  }
  s.closePath();
  return s;
}

export function buildTotalStation() {
  const root = new THREE.Group();
  const disposables: Disposable[] = [];
  const track = <T extends Disposable>(x: T) => {
    disposables.push(x);
    return x;
  };
  const C = TS07_COLORS;

  // ---------- Materials ----------
  const satin = (color: string, rough = 0.42, cc = 0.35) =>
    track(new THREE.MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: cc, clearcoatRoughness: 0.38 }));
  const mGreen = satin(C.green, 0.44, 0.3);
  const mGreenDeep = satin(C.greenDeep, 0.48, 0.2);
  const mWhite = satin(C.white, 0.38, 0.4);
  const mPanel = satin(C.panel, 0.45, 0.25);
  const mDark = track(new THREE.MeshPhysicalMaterial({ color: C.darkGrey, roughness: 0.55, metalness: 0.1, clearcoat: 0.15 }));
  const mFrame = track(new THREE.MeshPhysicalMaterial({ color: "#9aa1a1", roughness: 0.5, clearcoat: 0.2 }));
  const mRubber = track(new THREE.MeshStandardMaterial({ color: C.rubber, roughness: 0.85, metalness: 0 }));
  const mBlack = track(new THREE.MeshStandardMaterial({ color: "#121416", roughness: 0.5, metalness: 0.1 }));
  const mMetal = track(new THREE.MeshStandardMaterial({ color: C.metal, roughness: 0.3, metalness: 0.85 }));
  const mRed = satin(C.red, 0.4, 0.4);
  const mKeyDark = track(new THREE.MeshPhysicalMaterial({ color: C.keyDark, roughness: 0.5, clearcoat: 0.2 }));
  const mKeyLight = track(new THREE.MeshPhysicalMaterial({ color: C.keyLight, roughness: 0.5, clearcoat: 0.2 }));

  const screenTex = track(makeScreenTexture());
  // self-lit colour display; a little dimmer than pure white so the UI stays legible under tone mapping
  const mScreen = track(new THREE.MeshBasicMaterial({ map: screenTex, color: "#d9ddd9" }));
  const faceTex = track(makeKeyboardFaceTexture());
  const mFace = track(new THREE.MeshPhysicalMaterial({ map: faceTex, roughness: 0.45, clearcoat: 0.25 }));
  const navTex = track(makeNavTexture());
  const mNav = track(new THREE.MeshPhysicalMaterial({ map: navTex, roughness: 0.45, clearcoat: 0.2 }));
  const ringTex = track(makeLensRingTexture());
  const mLensRing = track(new THREE.MeshStandardMaterial({ map: ringTex, roughness: 0.35, metalness: 0.2 }));
  const depthTex = track(makeLensDepthTexture());
  const mLensDepth = track(new THREE.MeshStandardMaterial({ map: depthTex, emissive: "#ffffff", emissiveMap: depthTex, emissiveIntensity: 0.35, roughness: 0.2 }));
  const mGlass = track(
    new THREE.MeshPhysicalMaterial({
      color: "#1d5f86",
      roughness: 0.02,
      metalness: 0,
      transparent: true,
      opacity: 0.38,
      clearcoat: 1,
      clearcoatRoughness: 0.01,
      iridescence: 1,
      iridescenceIOR: 1.6,
      iridescenceThicknessMinimum: 180,
      iridescenceThicknessMaximum: 520,
      envMapIntensity: 2.2,
      specularIntensity: 1,
      depthWrite: false,
    }),
  );
  const badgeTex = track(makeBadgeTexture());
  const mBadge = track(new THREE.MeshPhysicalMaterial({ map: badgeTex, transparent: true, roughness: 0.35, clearcoat: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }));
  const plateTex = track(makeModelPlateTexture());
  const mPlate = track(new THREE.MeshStandardMaterial({ map: plateTex, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));
  const laserTex = track(makeLaserLabelTexture());
  const mLaser = track(new THREE.MeshStandardMaterial({ map: laserTex, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));

  const geo = <T extends THREE.BufferGeometry>(g: T) => track(g);
  const add = (
    parent: THREE.Object3D,
    g: THREE.BufferGeometry,
    m: THREE.Material,
    p: [number, number, number],
    r?: [number, number, number],
    shadow = true,
  ) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...p);
    if (r) mesh.rotation.set(...r);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const AX: [number, number, number] = [0, 0, Math.PI / 2]; // cylinder Y -> X
  const AZ: [number, number, number] = [Math.PI / 2, 0, 0]; // cylinder Y -> Z

  // ================= Tripod (Leica-style: red cast head, yellow legs with red fittings) =================
  const tripod = new THREE.Group();
  root.add(tripod);
  const fadeTex = track(makeFadeAlpha());
  const mTripodRed = satin(C.tripodRed, 0.42, 0.35);
  const mLeg = track(new THREE.MeshPhysicalMaterial({ color: C.tripodYellow, roughness: 0.5, clearcoat: 0.35, transparent: true, alphaMap: fadeTex, depthWrite: false }));
  const mLegRed = track(new THREE.MeshPhysicalMaterial({ color: C.tripodRed, roughness: 0.45, clearcoat: 0.3, transparent: true, alphaMap: fadeTex, depthWrite: false }));
  const mLegStripe = track(new THREE.MeshStandardMaterial({ color: "#6d7174", roughness: 0.35, metalness: 0.6, transparent: true, alphaMap: fadeTex, depthWrite: false }));

  const headGeo = geo(
    new THREE.ExtrudeGeometry(roundedTriangle(1.25, 0.5, -Math.PI / 6), { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 16 }),
  );
  add(tripod, headGeo, mTripodRed, [0, -0.03, 0], [-Math.PI / 2, 0, 0]);
  add(tripod, geo(roundedDisc(0.86, 0.06, 0.02)), mTripodRed, [0, 0.2, 0]); // machined top disc
  const legLen = 6.5;
  const legGeo = geo(new THREE.BoxGeometry(0.2, legLen, 0.17));
  legGeo.translate(0, -legLen / 2, 0);
  const stripeGeo = geo(new THREE.BoxGeometry(0.1, legLen * 0.8, 0.1));
  stripeGeo.translate(0, -legLen * 0.45 - 0.3, 0);
  const clampGeo = geo(new RoundedBoxGeometry(0.62, 0.22, 0.3, 2, 0.05));
  const hingeGeo = geo(new RoundedBoxGeometry(0.56, 0.26, 0.28, 2, 0.08));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const legPivot = new THREE.Group();
    legPivot.position.set(Math.cos(a) * 0.98, -0.06, Math.sin(a) * 0.98);
    legPivot.rotation.y = -a + Math.PI / 2;
    tripod.add(legPivot);
    add(legPivot, hingeGeo, mTripodRed, [0, -0.04, 0]);
    const leg = new THREE.Group();
    leg.rotation.x = -0.34; // splay outward
    legPivot.add(leg);
    for (const sx of [-0.17, 0.17]) {
      const l = new THREE.Mesh(legGeo, mLeg);
      l.position.set(sx, -0.12, 0);
      leg.add(l);
    }
    const st = new THREE.Mesh(stripeGeo, mLegStripe); // dark aluminium inner extension between the yellow bars
    st.position.set(0, -0.2, -0.01);
    leg.add(st);
    const clamp = new THREE.Mesh(clampGeo, mLegRed);
    clamp.position.set(0, -2.4, 0);
    leg.add(clamp);
  }
  const shadowTex = track(makeRadialTexture("rgba(0,0,0,0.7)", "rgba(0,0,0,0)"));
  const shadow = new THREE.Mesh(geo(new THREE.PlaneGeometry(2.6, 2.6)), track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.265;
  tripod.add(shadow);

  // ================= Instrument (sits on the tripod head) =================
  const inst = new THREE.Group();
  inst.position.y = 0.26;
  root.add(inst);

  // ---------- Tribrach (static, green) ----------
  const tribrach = new THREE.Group();
  inst.add(tribrach);
  add(tribrach, geo(roundedDisc(0.8, 0.1, 0.035)), mGreen, [0, 0, 0]); // circular base plate
  const triGeo = geo(new THREE.ExtrudeGeometry(roundedTriangle(0.7, 0.26, -Math.PI / 2), { depth: 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 }));
  add(tribrach, triGeo, mGreen, [0, 0.31, 0], [Math.PI / 2, 0, 0]); // top plate (corner at back)
  add(tribrach, geo(new THREE.CylinderGeometry(0.46, 0.5, 0.18, 48)), mGreenDeep, [0, 0.36, 0]); // hub
  const screwG = geo(knurledCylinder(0.15, 0.13, 22));
  const stemG = geo(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 12));
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + (i / 3) * Math.PI * 2; // one screw at the back, two at front corners
    const x = Math.cos(a) * 0.58;
    const z = Math.sin(a) * 0.58;
    add(tribrach, stemG, mMetal, [x, 0.17, z]);
    add(tribrach, screwG, mDark, [x, 0.19, z]);
  }
  // optical plummet eyepiece (front) + circular bubble + locking knob
  add(tribrach, geo(new THREE.CylinderGeometry(0.07, 0.08, 0.16, 20)), mDark, [0, 0.31, 0.56], AZ);
  add(tribrach, geo(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16)), mBlack, [0, 0.31, 0.645], AZ);
  add(tribrach, geo(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 20)), mLensDepth, [0.38, 0.4, -0.25]);
  add(tribrach, geo(new RoundedBoxGeometry(0.12, 0.08, 0.26, 2, 0.03)), mDark, [-0.5, 0.33, 0.25], [0, -0.6, 0]);

  // ---------- Alidade (rotates) ----------
  const alidade = new THREE.Group();
  alidade.position.y = 0.45;
  inst.add(alidade);
  const Y = (worldY: number) => worldY - 0.45; // helper: instrument-local heights -> alidade-local

  add(alidade, geo(new THREE.CylinderGeometry(0.62, 0.62, 0.1, 48)), mDark, [0, 0.05, 0]); // dark rotation ring
  // lower body (green)
  add(alidade, geo(new RoundedBoxGeometry(1.84, 0.9, 1.24, 4, 0.12)), mGreen, [0, Y(0.55 + 0.45), -0.02]);

  // U-standard uprights: side profile (z,y) extruded across x
  // back edge leans forward toward the top so the standard tapers like the TS07's
  const uprightShape = (front: number, back: number, h: number, rTop: number, lean = 0.14) => {
    const s = new THREE.Shape();
    const backTop = back + lean;
    s.moveTo(back, 0);
    s.lineTo(front, 0);
    s.lineTo(front, h - rTop);
    s.quadraticCurveTo(front, h, front - rTop, h);
    s.lineTo(backTop + rTop * 0.9, h);
    s.quadraticCurveTo(backTop, h, backTop - lean * 0.08, h - rTop * 1.1);
    s.closePath();
    return s;
  };
  const extrudeX = (shape: THREE.Shape, x0: number, x1: number, bevel: number) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 16 });
    g.rotateY(-Math.PI / 2); // shape x -> world z, extrusion -> world -x
    g.translate(x1, 0, 0); // extrusion now spans [x0, x1]
    return geo(g);
  };
  const upGreenShape = uprightShape(0.52, -0.56, 2.0, 0.42);
  const upLinerShape = uprightShape(0.5, -0.5, 1.98, 0.38, 0.1);
  const UP_BASE = Y(1.3);
  for (const sx of [-1, 1]) {
    // green outer part: faces at |x| 0.44..0.92
    const gGreen = extrudeX(upGreenShape, 0.5, 0.86, 0.06);
    const mG = add(alidade, gGreen, mGreen, [0, UP_BASE, 0]);
    // white/light-grey inner liner: faces at |x| 0.37..0.50
    const gLiner = extrudeX(upLinerShape, 0.4, 0.47, 0.03);
    const mL = add(alidade, gLiner, mWhite, [0, UP_BASE, 0]);
    if (sx < 0) {
      mG.scale.x = -1;
      mL.scale.x = -1;
    }
  }
  // white centre body under the telescope
  add(alidade, geo(new RoundedBoxGeometry(0.74, 0.5, 0.98, 3, 0.08)), mWhite, [0, Y(1.27 + 0.25), -0.02]);

  // carrying handle: green arch with dark grey grip on its underside
  const hs = new THREE.Shape();
  hs.moveTo(-0.75, 3.0);
  hs.lineTo(-0.75, 3.33);
  hs.quadraticCurveTo(-0.75, 3.63, -0.45, 3.63);
  hs.lineTo(0.45, 3.63);
  hs.quadraticCurveTo(0.75, 3.63, 0.75, 3.33);
  hs.lineTo(0.75, 3.0);
  hs.lineTo(0.56, 3.0);
  hs.lineTo(0.56, 3.27);
  hs.quadraticCurveTo(0.56, 3.47, 0.36, 3.47);
  hs.lineTo(-0.36, 3.47);
  hs.quadraticCurveTo(-0.56, 3.47, -0.56, 3.27);
  hs.lineTo(-0.56, 3.0);
  hs.closePath();
  const handleGeo = geo(new THREE.ExtrudeGeometry(hs, { depth: 0.26, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 4, curveSegments: 14 }));
  handleGeo.translate(0, 0, -0.16);
  add(alidade, handleGeo, mGreen, [0, Y(0), -0.06]);
  add(alidade, geo(new RoundedBoxGeometry(0.74, 0.06, 0.3, 2, 0.025)), mDark, [0, Y(3.445), -0.06]);
  // antenna stub, top right rear
  add(alidade, geo(new RoundedBoxGeometry(0.075, 0.74, 0.075, 2, 0.03)), mBlack, [0.8, Y(3.46), -0.44]);

  // drive knobs (endless drives) and side details
  const knobG = geo(knurledCylinder(0.15, 0.17, 26));
  const knobSmallG = geo(knurledCylinder(0.09, 0.12, 18));
  const collarG = geo(new THREE.CylinderGeometry(0.1, 0.11, 0.06, 24));
  add(alidade, collarG, mDark, [0.95, Y(2.1), 0.18], AX); // vertical drive (right upright)
  add(alidade, knobG, mRubber, [1.05, Y(2.1), 0.18], AX);
  add(alidade, collarG, mDark, [-0.95, Y(0.98), 0.24], AX); // horizontal drive (left, lower body)
  add(alidade, knobG, mRubber, [-1.05, Y(0.98), 0.24], AX);
  add(alidade, knobSmallG, mRubber, [-0.98, Y(1.58), 0.26], AX); // focus / trigger knob
  // red badge (generic red oval with white stripe) on both uprights, model plate on the left
  const badgeG = geo(new THREE.PlaneGeometry(0.34, 0.31));
  add(alidade, badgeG, mBadge, [-0.926, Y(2.78), 0.16], [0, -Math.PI / 2, 0], false);
  add(alidade, badgeG, mBadge, [0.926, Y(2.78), 0.16], [0, Math.PI / 2, 0], false);
  add(alidade, geo(new THREE.PlaneGeometry(0.26, 0.1)), mPlate, [-0.926, Y(2.34), 0.2], [0, -Math.PI / 2, 0], false);

  // ---------- Keyboard / display units (front + back) ----------
  const keyG = geo(new RoundedBoxGeometry(0.105, 0.068, 0.04, 2, 0.014));
  const fKeyG = geo(new RoundedBoxGeometry(0.13, 0.062, 0.035, 2, 0.014));
  const buildKeyboard = () => {
    const kb = new THREE.Group();
    add(kb, geo(new RoundedBoxGeometry(1.86, 1.06, 0.16, 4, 0.06)), mPanel, [0, 0, 0]);
    add(kb, geo(new RoundedBoxGeometry(1.9, 1.1, 0.1, 4, 0.05)), mFrame, [0, 0, -0.04]); // darker grey bumper
    const face = new THREE.Mesh(geo(new THREE.PlaneGeometry(1.76, 0.96)), mFace);
    face.position.z = 0.0805;
    kb.add(face);
    const screen = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.85, 0.584)), mScreen);
    screen.position.set(-0.347, 0.108, 0.087);
    kb.add(screen);
    // keys: numeric pad (4 cols x 5 rows; first column light grey), function keys, nav-side keys
    const darkPos: [number, number][] = [];
    const lightPos: [number, number][] = [];
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 4; c++) {
        if (r === 4 && c === 3) continue; // red key goes here
        (c === 0 ? lightPos : darkPos).push([0.24 + c * 0.15, 0.36 - r * 0.09]);
      }
    lightPos.push([0.27, -0.15], [0.27, -0.29], [0.79, -0.15], [0.79, -0.29]);
    const inst = (m: THREE.Material, pts: [number, number][], g: THREE.BufferGeometry, z: number) => {
      const im = new THREE.InstancedMesh(g, m, pts.length);
      const o = new THREE.Object3D();
      pts.forEach(([x, y], i) => {
        o.position.set(x, y, z);
        o.updateMatrix();
        im.setMatrixAt(i, o.matrix);
      });
      im.castShadow = true;
      kb.add(im);
      track({ dispose: () => im.dispose() });
    };
    inst(mKeyDark, darkPos, keyG, 0.09);
    inst(mKeyLight, lightPos, keyG, 0.09);
    inst(mKeyLight, [0, 1, 2, 3].map((i) => [-0.653 + i * 0.193, -0.33] as [number, number]), fKeyG, 0.088);
    add(kb, keyG, mRed, [0.69, 0.0, 0.09], undefined, false); // red (on/off) key
    // red-ringed round navigation pad with OK
    add(kb, geo(new THREE.TorusGeometry(0.128, 0.02, 12, 48)), mRed, [0.53, -0.22, 0.09], undefined, false);
    add(kb, geo(new THREE.CylinderGeometry(0.112, 0.112, 0.03, 40)), mNav, [0.53, -0.22, 0.09], [Math.PI / 2, Math.PI / 2, 0], false);
    return kb;
  };
  const kbFront = buildKeyboard();
  kbFront.position.set(0, Y(0.99), 0.69);
  kbFront.rotation.x = -0.24;
  alidade.add(kbFront);
  const kbBack = buildKeyboard();
  kbBack.position.set(0, Y(0.99), -0.73);
  kbBack.rotation.set(0.24, Math.PI, 0);
  alidade.add(kbBack);

  // ---------- Telescope (tilts about trunnion axis) ----------
  const AXIS_Y = 2.5;
  const telescope = new THREE.Group();
  telescope.position.set(0, Y(AXIS_Y), 0);
  alidade.add(telescope);
  add(telescope, geo(new THREE.CylinderGeometry(0.14, 0.14, 0.8, 20)), mDark, [0, 0, 0], AX); // trunnion
  add(telescope, geo(new RoundedBoxGeometry(0.7, 1.2, 0.98, 5, 0.13)), mWhite, [0, 0.02, 0]); // housing
  // objective (front, +z): white boss, dark bezel, lettering ring, coated glass
  add(telescope, geo(new THREE.CylinderGeometry(0.335, 0.345, 0.07, 56)), mWhite, [0, 0, 0.5], AZ);
  add(telescope, geo(new THREE.CylinderGeometry(0.3, 0.31, 0.06, 56)), mBlack, [0, 0, 0.545], AZ);
  const ring = add(telescope, geo(new THREE.RingGeometry(0.2, 0.3, 64)), mLensRing, [0, 0, 0.579], undefined, false);
  ring.receiveShadow = false;
  add(telescope, geo(new THREE.CircleGeometry(0.21, 48)), mLensDepth, [0, 0, 0.577], undefined, false);
  const Rs = 0.4;
  const theta = Math.asin(0.21 / Rs);
  const cap = add(telescope, geo(new THREE.SphereGeometry(Rs, 48, 10, 0, Math.PI * 2, 0, theta)), mGlass, [0, 0, 0.578 - Rs * Math.cos(theta)], AZ, false);
  cap.renderOrder = 2;
  // sighting collimator on top (white box with dark sight slot)
  add(telescope, geo(new RoundedBoxGeometry(0.32, 0.15, 0.52, 2, 0.04)), mWhite, [0, 0.68, 0.04]);
  add(telescope, geo(new THREE.PlaneGeometry(0.17, 0.055)), mBlack, [0, 0.68, 0.302], undefined, false);
  add(telescope, geo(new THREE.PlaneGeometry(0.11, 0.05)), mBlack, [0, 0.68, -0.222], [0, Math.PI, 0], false);
  // small dark window above the objective (laser pointer / guide light)
  add(telescope, geo(new RoundedBoxGeometry(0.16, 0.08, 0.03, 2, 0.012)), mBlack, [0, 0.46, 0.49]);
  // laser warning label on telescope side
  add(telescope, geo(new THREE.PlaneGeometry(0.13, 0.065)), mLaser, [-0.352, 0.34, 0.28], [0, -Math.PI / 2, 0], false);
  // eyepiece + focusing ring (back, -z)
  add(telescope, geo(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 40)), mDark, [0, 0, -0.52], AZ);
  add(telescope, geo(knurledCylinder(0.17, 0.08, 30)), mRubber, [0, 0, -0.59], AZ);
  add(telescope, geo(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 32)), mRubber, [0, 0, -0.7], AZ);
  add(telescope, geo(new THREE.CircleGeometry(0.075, 32)), mLensDepth, [0, 0, -0.781], [0, Math.PI, 0], false);

  root.position.y = -1.2;

  return {
    root,
    alidade,
    telescope,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

/**
 * Environment + lights. Keeps the site's warm orange key/rim character but with a neutral fill and
 * neutral tone mapping so the Leica green and white plastics read true.
 */
export function setupStudio(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.8;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = pmrem.fromScene(room, 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.38;

  scene.add(new THREE.HemisphereLight(0xf3f5f6, 0x2a1a10, 0.45));
  const key = new THREE.DirectionalLight(0xfff0e2, 1.9); // warm-white key
  key.position.set(4.5, 6, 5.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -3;
  key.shadow.camera.right = 3;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xeaf0f6, 0.55); // neutral front-left fill
  fill.position.set(-5, 2, 6);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xff7a1a, 3.0); // orange rim (theme)
  rim.position.set(-5, 3.5, -4.5);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffb27a, 1.1);
  rim2.position.set(5, 2, -5);
  scene.add(rim2);

  return () => {
    envTex.dispose();
    pmrem.dispose();
    room.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
  };
}
