import * as THREE from "three";

/** Canvas helpers for the procedural Leica FlexLine TS07 model. All textures are tiny and generated at runtime. */

const canvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
};

const tex = (c: HTMLCanvasElement, srgb = true) => {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** Captivate-style colour touch screen: Start/Manage tabs, Setup / Survey / Setout tiles, Apps / Settings / New Job row. */
export function makeScreenTexture() {
  const [c, g] = canvas(512, 352);
  g.fillStyle = "#f4f6f4";
  g.fillRect(0, 0, 512, 352);
  // status bar
  g.fillStyle = "#3b3f3d";
  g.fillRect(0, 0, 512, 40);
  g.fillStyle = "#e9ece9";
  g.font = "bold 22px Arial, Helvetica, sans-serif";
  g.textBaseline = "middle";
  g.fillText("20018.1", 14, 21);
  g.fillStyle = "#cfd4cf";
  for (let i = 0; i < 4; i++) g.fillRect(380 + i * 30, 12, 20, 16);
  g.fillStyle = "#8fd14f";
  g.fillRect(482, 12, 22, 16);
  // tabs
  g.fillStyle = "#5fb336";
  g.fillRect(0, 40, 128, 40);
  g.fillStyle = "#ffffff";
  g.font = "bold 22px Arial, Helvetica, sans-serif";
  g.fillText("Start", 30, 61);
  g.fillStyle = "#e2e6e2";
  g.fillRect(128, 40, 384, 40);
  g.fillStyle = "#2c302e";
  g.fillText("Manage", 150, 61);
  // tiles
  const tiles = ["Setup", "Survey", "Setout"];
  tiles.forEach((t, i) => {
    const x = 14 + i * 166;
    g.fillStyle = i === 0 ? "#e8f5df" : "#ffffff";
    rr(g, x, 94, 152, 150, 10);
    g.fill();
    g.strokeStyle = i === 0 ? "#5fb336" : "#c9cfc9";
    g.lineWidth = i === 0 ? 5 : 2;
    g.stroke();
    // simple instrument / pin icon
    g.fillStyle = "#3d9a2a";
    g.beginPath();
    g.arc(x + 76, 146, 18, Math.PI, 0);
    g.lineTo(x + 76, 186);
    g.closePath();
    g.fill();
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(x + 76, 146, 7, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#1f2321";
    g.font = "bold 23px Arial, Helvetica, sans-serif";
    g.textAlign = "center";
    g.fillText(t, x + 76, 220);
    g.textAlign = "left";
  });
  // bottom row
  g.fillStyle = "#e6eae6";
  g.fillRect(0, 262, 512, 90);
  g.fillStyle = "#1f2321";
  g.font = "bold 22px Arial, Helvetica, sans-serif";
  [
    ["Apps", 22],
    ["Settings", 190],
    ["New Job", 358],
  ].forEach(([t, x]) => {
    g.fillStyle = "#4a8f2f";
    g.fillRect((x as number) + 4, 296, 22, 22);
    g.fillStyle = "#1f2321";
    g.fillText(t as string, (x as number) + 36, 308);
  });
  return tex(c);
}

/** Printed face of the keyboard unit: soft panel shading, screen bezel, key legends, fine separators. */
export function makeKeyboardFaceTexture() {
  const [c, g] = canvas(1024, 584); // ~1.84 x 1.05 aspect
  const grad = g.createLinearGradient(0, 0, 0, 584);
  grad.addColorStop(0, "#eef0f0");
  grad.addColorStop(1, "#d9dddd");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 584);
  // inner bevel line
  g.strokeStyle = "rgba(120,128,128,0.35)";
  g.lineWidth = 4;
  rr(g, 18, 18, 988, 548, 40);
  g.stroke();
  // screen bezel (dark)
  g.fillStyle = "#2a2e2d";
  rr(g, 60, 50, 500, 352, 14);
  g.fill();
  // function key legends under the screen
  g.fillStyle = "#4b5150";
  g.font = "bold 22px Arial, Helvetica, sans-serif";
  g.textAlign = "center";
  ["F1", "F2", "F3", "F4"].forEach((t, i) => g.fillText(t, 132 + i * 112, 506));
  // keypad legends (tiny numerals next to keys are printed on keys themselves; here we print group outlines)
  g.strokeStyle = "rgba(90,96,96,0.25)";
  g.lineWidth = 3;
  rr(g, 600, 44, 380, 300, 20);
  g.stroke();
  // corner screws
  g.fillStyle = "#b5bbba";
  [
    [44, 44],
    [980, 44],
    [44, 540],
    [980, 540],
  ].forEach(([x, y]) => {
    g.beginPath();
    g.arc(x, y, 9, 0, Math.PI * 2);
    g.fill();
  });
  return tex(c);
}

/** Small key-cap texture atlas is overkill; one shared legend sheet for the numeric keys. */
export function makeKeyLegendTexture() {
  const [c, g] = canvas(64, 48);
  g.fillStyle = "#5b6160";
  g.fillRect(0, 0, 64, 48);
  g.fillStyle = "rgba(255,255,255,0.75)";
  g.fillRect(22, 21, 20, 5);
  return tex(c);
}

/** Lettering ring around the objective: dark anodised ring with fine white engraving (generic text, no trademarks). */
export function makeLensRingTexture() {
  const [c, g] = canvas(512, 512);
  g.fillStyle = "#151719";
  g.fillRect(0, 0, 512, 512);
  g.translate(256, 256);
  g.fillStyle = "rgba(235,238,240,0.85)";
  g.font = "bold 30px Arial, Helvetica, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const text = "COAXIAL EDM · 30x · Ø 40 mm · MULTI-COATED · ";
  const R = 214;
  const chars = text.split("");
  const step = (Math.PI * 2) / chars.length;
  chars.forEach((ch, i) => {
    g.save();
    g.rotate(i * step);
    g.translate(0, -R);
    g.fillText(ch, 0, 0);
    g.restore();
  });
  return tex(c);
}

/** Deep blue/teal coated glass with inner reflections, used under the glossy physical glass cap. */
export function makeLensDepthTexture() {
  const [c, g] = canvas(256, 256);
  const grad = g.createRadialGradient(118, 112, 4, 128, 128, 128);
  grad.addColorStop(0, "#7fd2ff");
  grad.addColorStop(0.18, "#2f86c8");
  grad.addColorStop(0.45, "#163f7a");
  grad.addColorStop(0.75, "#0b1d3c");
  grad.addColorStop(1, "#05080f");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  // reticle-ish inner rings
  g.strokeStyle = "rgba(160,220,255,0.35)";
  g.lineWidth = 3;
  [40, 70].forEach((r) => {
    g.beginPath();
    g.arc(128, 128, r, 0, Math.PI * 2);
    g.stroke();
  });
  return tex(c);
}

/** Red oval badge with a single white stripe (generic, not the trademark lettering). */
export function makeBadgeTexture() {
  const [c, g] = canvas(256, 256);
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#d1121b";
  g.beginPath();
  g.ellipse(128, 128, 122, 112, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "rgba(255,255,255,0.95)";
  g.lineWidth = 18;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(62, 150);
  g.bezierCurveTo(100, 96, 150, 160, 196, 104);
  g.stroke();
  return tex(c);
}

export function makeModelPlateTexture() {
  const [c, g] = canvas(256, 96);
  g.fillStyle = "#e9ecec";
  rr(g, 2, 2, 252, 92, 14);
  g.fill();
  g.strokeStyle = "#9aa2a1";
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = "#2b2f2e";
  g.font = "bold 58px Arial, Helvetica, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("TS07", 128, 50);
  return tex(c);
}

export function makeLaserLabelTexture() {
  const [c, g] = canvas(128, 64);
  g.fillStyle = "#f2d21b";
  g.fillRect(0, 0, 128, 64);
  g.fillStyle = "#1b1b1b";
  g.beginPath();
  g.moveTo(20, 50);
  g.lineTo(40, 14);
  g.lineTo(60, 50);
  g.closePath();
  g.fill();
  g.fillRect(70, 18, 46, 6);
  g.fillRect(70, 30, 38, 6);
  g.fillRect(70, 42, 44, 6);
  return tex(c);
}

export function makeRadialTexture(inner: string, outer: string) {
  const [c, g] = canvas(256, 256);
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  return tex(c);
}

/** Vertical alpha gradient for tripod legs: opaque at the head, fading out downward. */
export function makeFadeAlpha() {
  const [c, g] = canvas(4, 256);
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.4, "#c4c4c4");
  grad.addColorStop(1, "#000000");
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, 256);
  return tex(c, false);
}

/** Navigation pad centre: light grey disc with four arrow marks and an OK legend. */
export function makeNavTexture() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = "#dfe3e3";
  g.beginPath();
  g.arc(128, 128, 128, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#3d4443";
  for (let i = 0; i < 4; i++) {
    g.save();
    g.translate(128, 128);
    g.rotate((i * Math.PI) / 2);
    g.beginPath();
    g.moveTo(0, -104);
    g.lineTo(-16, -82);
    g.lineTo(16, -82);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.fillStyle = "#c8ccca";
  g.beginPath();
  g.arc(128, 128, 52, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = "#9da3a2";
  g.lineWidth = 4;
  g.stroke();
  g.fillStyle = "#2a2f2e";
  g.font = "bold 44px Arial, Helvetica, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("OK", 128, 131);
  return tex(c);
}
