import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Procedural, real-time 3D total station (Leica / Sokkia style) built with plain three.js.
 * - The alidade (upper body + standards + telescope) turns around its vertical axis with page scroll,
 *   smoothed with damping, plus a very slow idle turn and a subtle float.
 * - Telescope tilts slightly with scroll.
 * - Transparent canvas, DPR capped at 2, rendering pauses when off-screen / tab hidden.
 * - prefers-reduced-motion: renders one static, nicely angled pose.
 */

type Props = { className?: string; reducedMotion?: boolean };

const COLORS = {
  body: "#F2A414", // instrument yellow-orange
  bodyDeep: "#D9870A",
  grey: "#2B2B2E",
  greyMid: "#3E3E43",
  metal: "#9A9AA0",
  rubber: "#161618",
};

function makeLabelTexture(text: string, sub: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = "#1d1d20";
  g.font = "bold 92px Arial, Helvetica, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 256, 108);
  g.font = "600 40px Arial, Helvetica, sans-serif";
  g.fillStyle = "#3a2a10";
  g.fillText(sub, 256, 186);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeScreenTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 160;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, "#9fd0c4");
  grad.addColorStop(1, "#6fa79b");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 160);
  g.fillStyle = "#13302a";
  g.font = "bold 22px monospace";
  g.fillText("Hz  127°41'08\"", 14, 40);
  g.fillText("V    91°12'44\"", 14, 74);
  g.fillText("SD   48.326 m", 14, 108);
  g.fillStyle = "#1e4a40";
  g.fillRect(14, 126, 228, 2);
  g.font = "16px monospace";
  g.fillText("MEAS  DIST  REC  F1", 14, 150);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeRadialTexture(inner: string, outer: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeFadeAlpha() {
  // vertical alpha gradient for tripod legs (opaque at top, fading downward)
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.45, "#bbbbbb");
  grad.addColorStop(1, "#000000");
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  return new THREE.CanvasTexture(c);
}

function buildTotalStation() {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => {
    disposables.push(x);
    return x;
  };

  const mBody = track(new THREE.MeshPhysicalMaterial({ color: COLORS.body, roughness: 0.38, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.35 }));
  const mBodyDeep = track(new THREE.MeshPhysicalMaterial({ color: COLORS.bodyDeep, roughness: 0.45, metalness: 0.05, clearcoat: 0.4 }));
  const mGrey = track(new THREE.MeshStandardMaterial({ color: COLORS.grey, roughness: 0.55, metalness: 0.25 }));
  const mGreyMid = track(new THREE.MeshStandardMaterial({ color: COLORS.greyMid, roughness: 0.5, metalness: 0.3 }));
  const mMetal = track(new THREE.MeshStandardMaterial({ color: COLORS.metal, roughness: 0.3, metalness: 0.85 }));
  const mRubber = track(new THREE.MeshStandardMaterial({ color: COLORS.rubber, roughness: 0.9, metalness: 0 }));
  const mGlass = track(new THREE.MeshPhysicalMaterial({ color: "#3a7fa8", roughness: 0.04, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.02, emissive: "#ff7a1a", emissiveIntensity: 0.22, envMapIntensity: 2.6 }));
  const screenTex = track(makeScreenTexture());
  const mScreen = track(new THREE.MeshStandardMaterial({ map: screenTex, emissive: "#ffffff", emissiveMap: screenTex, emissiveIntensity: 0.55, roughness: 0.25 }));
  const mKey = track(new THREE.MeshStandardMaterial({ color: "#d8d8dc", roughness: 0.6 }));
  const mKeyAccent = track(new THREE.MeshStandardMaterial({ color: "#E85D04", roughness: 0.5 }));
  const labelTex = track(makeLabelTexture("GEOAXIS", "TS-16 R500"));
  const mLabel = track(new THREE.MeshBasicMaterial({ map: labelTex, transparent: true, toneMapped: false, opacity: 0.88 }));

  const geo = <T extends THREE.BufferGeometry>(g: T) => track(g);
  const add = (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], r?: [number, number, number]) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...p);
    if (r) mesh.rotation.set(...r);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // ---------- Tripod (yellow aluminium head + legs fading downward) ----------
  const tripod = new THREE.Group();
  root.add(tripod);
  const fadeTex = track(makeFadeAlpha());
  const mLeg = track(new THREE.MeshStandardMaterial({ color: "#c9a25a", roughness: 0.55, metalness: 0.35, transparent: true, alphaMap: fadeTex, depthWrite: false }));
  const mLegMetal = track(new THREE.MeshStandardMaterial({ color: "#8b8b90", roughness: 0.4, metalness: 0.7, transparent: true, alphaMap: fadeTex, depthWrite: false }));
  // head: rounded triangle plate
  const headShape = new THREE.Shape();
  const R = 1.3;
  for (let i = 0; i < 3; i++) {
    const a0 = (i / 3) * Math.PI * 2 - 0.42;
    const a1 = (i / 3) * Math.PI * 2 + 0.42;
    const p0 = [Math.cos(a0) * R, Math.sin(a0) * R];
    const p1 = [Math.cos(a1) * R, Math.sin(a1) * R];
    if (i === 0) headShape.moveTo(p0[0], p0[1]);
    else headShape.lineTo(p0[0], p0[1]);
    headShape.absarc(0, 0, R, a0, a1, false);
    headShape.lineTo(p1[0], p1[1]);
  }
  const headGeo = geo(new THREE.ExtrudeGeometry(headShape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 24 }));
  add(tripod, headGeo, track(new THREE.MeshStandardMaterial({ color: "#d8b24a", roughness: 0.4, metalness: 0.55 })), [0, -0.05, 0], [-Math.PI / 2, 0, 0]);
  const legLen = 6.5;
  const legGeo = geo(new THREE.BoxGeometry(0.34, legLen, 0.2));
  // shift so top of leg is at origin
  legGeo.translate(0, -legLen / 2, 0);
  const legInnerGeo = geo(new THREE.BoxGeometry(0.1, legLen * 0.92, 0.26));
  legInnerGeo.translate(0, -legLen * 0.46, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const legPivot = new THREE.Group();
    legPivot.position.set(Math.cos(a) * 1.05, -0.12, Math.sin(a) * 1.05);
    legPivot.rotation.y = -a + Math.PI / 2;
    tripod.add(legPivot);
    const leg = new THREE.Group();
    leg.rotation.x = 0.36; // splay outward
    legPivot.add(leg);
    const l1 = new THREE.Mesh(legGeo, mLeg);
    l1.position.x = -0.13;
    const l2 = new THREE.Mesh(legGeo, mLeg);
    l2.position.x = 0.13;
    const l3 = new THREE.Mesh(legInnerGeo, mLegMetal);
    leg.add(l1, l2, l3);
    // hinge block
    add(legPivot, geo(new THREE.BoxGeometry(0.62, 0.3, 0.3)), mGreyMid, [0, -0.05, 0]);
  }
  // soft contact shadow on tripod head
  const shadowTex = track(makeRadialTexture("rgba(0,0,0,0.75)", "rgba(0,0,0,0)"));
  const shadow = new THREE.Mesh(geo(new THREE.PlaneGeometry(2.8, 2.8)), track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.23;
  tripod.add(shadow);

  // ---------- Tribrach (fixed; does not rotate with alidade) ----------
  const tribrach = new THREE.Group();
  tribrach.position.y = 0.24;
  root.add(tribrach);
  add(tribrach, geo(new THREE.CylinderGeometry(1.0, 1.05, 0.1, 48)), mGrey, [0, 0.05, 0]); // circular base plate
  // triangular tribrach body
  const triShape = new THREE.Shape();
  const TR = 0.98;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * TR;
    const y = Math.sin(a) * TR;
    if (i === 0) triShape.moveTo(x, y);
    else triShape.lineTo(x, y);
  }
  triShape.closePath();
  const triGeo = geo(new THREE.ExtrudeGeometry(triShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.04, bevelSegments: 6 }));
  add(tribrach, triGeo, mGreyMid, [0, 0.52, 0], [Math.PI / 2, 0, 0]);
  // three leveling (foot) screws
  const screwGeo = geo(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 24));
  const screwKnurl = geo(new THREE.CylinderGeometry(0.215, 0.215, 0.07, 18));
  const screwStem = geo(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 12));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * 0.86;
    const z = -Math.sin(a) * 0.86;
    add(tribrach, screwStem, mMetal, [x, 0.22, z]);
    add(tribrach, screwGeo, mGrey, [x, 0.3, z]);
    add(tribrach, screwKnurl, mRubber, [x, 0.3, z]);
  }
  // locking clamp lever + circular bubble level
  add(tribrach, geo(new THREE.BoxGeometry(0.18, 0.12, 0.42)), mBodyDeep, [0.0, 0.46, 0.92]);
  add(tribrach, geo(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 24)), mGlass, [0.55, 0.56, 0.32]);
  // rotating base collar
  add(tribrach, geo(new THREE.CylinderGeometry(0.72, 0.8, 0.22, 48)), mGrey, [0, 0.68, 0]);

  // ---------- Alidade (rotates around vertical axis) ----------
  const alidade = new THREE.Group();
  alidade.position.y = 1.03;
  root.add(alidade);
  add(alidade, geo(new THREE.CylinderGeometry(0.74, 0.74, 0.12, 48)), mGreyMid, [0, 0.03, 0]);
  // lower body
  const bodyW = 1.95;
  const bodyD = 1.35;
  const bodyH = 0.86;
  add(alidade, geo(new RoundedBoxGeometry(bodyW, bodyH, bodyD, 4, 0.14)), mBody, [0, 0.09 + bodyH / 2, 0]);
  // dark grey belt between base and body
  add(alidade, geo(new RoundedBoxGeometry(bodyW * 0.96, 0.12, bodyD * 0.96, 2, 0.05)), mGrey, [0, 0.14, 0]);

  // display + keypad panels on front (+z) and back (-z)
  const addPanel = (sideZ: number) => {
    const s = Math.sign(sideZ);
    const panel = new THREE.Group();
    panel.position.set(0, 0.09 + bodyH * 0.52, sideZ * (bodyD / 2 + 0.01));
    if (s < 0) panel.rotation.y = Math.PI;
    panel.rotation.x = -0.12 * 1;
    alidade.add(panel);
    add(panel, geo(new RoundedBoxGeometry(1.62, 0.7, 0.08, 2, 0.03)), mGrey, [0, 0, 0.02]);
    const screen = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.66, 0.42)), mScreen);
    screen.position.set(-0.36, 0.04, 0.065);
    panel.add(screen);
    const keyG = geo(new RoundedBoxGeometry(0.11, 0.08, 0.05, 1, 0.015));
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 4; c++) {
        const k = new THREE.Mesh(keyG, r === 0 && c === 3 ? mKeyAccent : mKey);
        k.position.set(0.18 + c * 0.155, 0.2 - r * 0.125, 0.07);
        panel.add(k);
      }
  };
  addPanel(1);
  addPanel(-1);

  // horizontal clamp/tangent screw on body side
  add(alidade, geo(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 20)), mRubber, [bodyW / 2 + 0.1, 0.36, 0.32], [0, 0, Math.PI / 2]);
  add(alidade, geo(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12)), mMetal, [bodyW / 2 + 0.0, 0.36, 0.32], [0, 0, Math.PI / 2]);

  // ---------- Standards (U-shaped uprights) ----------
  const stdTop = 0.09 + bodyH; // top of body
  const stdH = 1.5;
  const stdX = 0.74;
  const axisY = stdTop + stdH * 0.66; // trunnion axis height
  const stdGeo = geo(new RoundedBoxGeometry(0.4, stdH, 1.08, 4, 0.12));
  for (const sx of [-1, 1]) {
    add(alidade, stdGeo, mBody, [sx * stdX, stdTop + stdH / 2 - 0.08, 0]);
    // dark side cover where the trunnion sits
    add(alidade, geo(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 40)), mGrey, [sx * (stdX + 0.21), axisY, 0], [0, 0, Math.PI / 2]);
    add(alidade, geo(new THREE.CylinderGeometry(0.22, 0.24, 0.12, 32)), mGreyMid, [sx * (stdX + 0.27), axisY, 0], [0, 0, Math.PI / 2]);
  }
  // brand label on the right upright
  const label = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.86, 0.43)), mLabel);
  label.position.set(stdX + 0.205, stdTop + 0.36, 0);
  label.rotation.y = Math.PI / 2;
  alidade.add(label);
  const label2 = label.clone();
  label2.position.x = -(stdX + 0.205);
  label2.rotation.y = -Math.PI / 2;
  alidade.add(label2);
  // vertical tangent knob on the right upright
  add(alidade, geo(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 24)), mRubber, [stdX + 0.31, stdTop + 0.36, 0.38], [0, 0, Math.PI / 2]);
  // focus/trigger key on standard front
  add(alidade, geo(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 20)), mKeyAccent, [stdX, stdTop + 0.9, 0.55], [Math.PI / 2, 0, 0]);

  // carrying handle across the top of both standards
  const handleY = stdTop + stdH - 0.02;
  for (const sx of [-1, 1]) add(alidade, geo(new RoundedBoxGeometry(0.3, 0.3, 0.5, 2, 0.08)), mGrey, [sx * stdX, handleY + 0.1, -0.05]);
  const handleBar = geo(new RoundedBoxGeometry(stdX * 2 + 0.3, 0.16, 0.36, 3, 0.07));
  add(alidade, handleBar, mGrey, [0, handleY + 0.3, -0.05]);
  add(alidade, geo(new RoundedBoxGeometry(stdX * 2 - 0.25, 0.05, 0.25, 1, 0.02)), mRubber, [0, handleY + 0.2, -0.05]);

  // ---------- Telescope (tilts around trunnion axis) ----------
  const telescope = new THREE.Group();
  telescope.position.set(0, axisY, 0);
  alidade.add(telescope);
  // trunnion axle
  add(telescope, geo(new THREE.CylinderGeometry(0.17, 0.17, stdX * 2, 24)), mMetal, [0, 0, 0], [0, 0, Math.PI / 2]);
  // central housing block
  add(telescope, geo(new RoundedBoxGeometry(0.86, 0.72, 0.9, 4, 0.16)), mGrey, [0, 0, 0]);
  // barrel (along z)
  const tz = (g: THREE.BufferGeometry, m: THREE.Material, z: number, rr = 0) => add(telescope, g, m, [0, 0, z], [Math.PI / 2 + rr, 0, 0]);
  tz(geo(new THREE.CylinderGeometry(0.4, 0.34, 0.75, 40)), mGreyMid, 0.68);
  tz(geo(new THREE.CylinderGeometry(0.47, 0.42, 0.24, 48)), mGrey, 1.13); // objective hood
  tz(geo(new THREE.TorusGeometry(0.44, 0.035, 12, 48)), mMetal, 1.25, -Math.PI / 2);
  const lens = add(telescope, geo(new THREE.SphereGeometry(0.42, 40, 20, 0, Math.PI * 2, 0, Math.PI / 5)), mGlass, [0, 0, 1.03], [Math.PI / 2, 0, 0]);
  lens.scale.set(1, 0.45, 1);
  tz(geo(new THREE.CylinderGeometry(0.4, 0.4, 0.02, 40)), mGlass, 1.19);
  tz(geo(new THREE.TorusGeometry(0.25, 0.025, 10, 40)), mRubber, 1.2, -Math.PI / 2);
  // eyepiece at back
  tz(geo(new THREE.CylinderGeometry(0.25, 0.3, 0.3, 32)), mGreyMid, -0.58);
  tz(geo(new THREE.CylinderGeometry(0.2, 0.22, 0.26, 32)), mRubber, -0.84);
  tz(geo(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 24)), mGlass, -0.98);
  // focusing ring
  tz(geo(new THREE.CylinderGeometry(0.33, 0.33, 0.14, 40)), mRubber, -0.36);
  // sighting collimator on top of telescope
  add(telescope, geo(new RoundedBoxGeometry(0.16, 0.14, 0.62, 2, 0.04)), mBody, [0, 0.44, 0.22]);
  add(telescope, geo(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 12)), mKeyAccent, [0, 0.44, 0.54], [Math.PI / 2, 0, 0]);

  // re-center root so the instrument body sits around origin
  root.position.y = -1.25;

  return {
    root,
    alidade,
    telescope,
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

export default function TotalStation3D({ className = "", reducedMotion = false }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.pointerEvents = "none";
    renderer.domElement.setAttribute("aria-hidden", "true");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTex = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.45;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 2.3, 12.2);
    camera.lookAt(0, 0.1, 0);

    // Lights: warm orange key, rim from behind, soft fill
    scene.add(new THREE.HemisphereLight(0xffe6cc, 0x1a0d05, 0.55));
    const key = new THREE.DirectionalLight(0xffb070, 2.6);
    key.position.set(4.5, 6, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -3;
    key.shadow.bias = -0.0008;
    key.shadow.normalBias = 0.02;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff7a1a, 3.2);
    rim.position.set(-5, 3.5, -4.5);
    scene.add(rim);
    const rim2 = new THREE.DirectionalLight(0xffd2a8, 1.2);
    rim2.position.set(5, 2, -5);
    scene.add(rim2);
    const fill = new THREE.DirectionalLight(0xc9d6ff, 0.35);
    fill.position.set(-4, 1, 6);
    scene.add(fill);

    const ts = buildTotalStation();
    const stage = new THREE.Group();
    stage.add(ts.root);
    scene.add(stage);

    // sizing
    let w = 1;
    let h = 1;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole instrument in frame on narrow/tall canvases
      const fitFov = camera.aspect < 0.85 ? 30 / Math.max(0.62, camera.aspect / 0.85) : 30;
      camera.fov = fitFov;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!running) renderer.render(scene, camera);
    });
    ro.observe(wrap);

    const BASE_ANGLE = -0.62; // pleasant 3/4 view showing the front display
    const RAD_PER_PX = (Math.PI * 2) / 900; // one full turn per ~900px of scroll
    let current = BASE_ANGLE + window.scrollY * RAD_PER_PX;
    let idle = 0;
    let tilt = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;
    let visible = true;
    let firstFrame = true;

    const pose = (angle: number, tiltX: number, floatY: number) => {
      ts.alidade.rotation.y = angle;
      ts.telescope.rotation.x = tiltX;
      stage.position.y = floatY;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      idle += dt * 0.12; // very slow idle turn (rad/s)
      const target = BASE_ANGLE + window.scrollY * RAD_PER_PX + idle;
      const k = 1 - Math.exp(-dt * 5); // frame-rate independent damping
      current += (target - current) * k;
      const tiltTarget = -0.08 + Math.sin(window.scrollY / 520) * 0.16;
      tilt += (tiltTarget - tilt) * k;
      pose(current, tilt, Math.sin(now / 1400) * 0.05);
      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        setReady(true);
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reducedMotion) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    if (reducedMotion) {
      pose(BASE_ANGLE, -0.06, 0);
      renderer.render(scene, camera);
      setReady(true);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) start();
        else stop();
      },
      { rootMargin: "120px" },
    );
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVis);

    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
    };
    renderer.domElement.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("webglcontextlost", onLost);
      ts.dispose();
      envTex.dispose();
      pmrem.dispose();
      room.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapRef}
      className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 96%)",
        maskImage: "linear-gradient(to bottom, #000 62%, transparent 96%)",
      }}
      data-ts-ready={ready ? "1" : "0"}
      data-ts-failed={failed ? "1" : "0"}
    />
  );
}
