// Renders the ~30s product showcase reel from the real app screenshots.
// 1. Composes each scene (screenshot + caption) as a 1920x1080 PNG with headless Chrome.
// 2. Animates the scenes with ffmpeg (slow zoom + crossfades) into an H.264 MP4 and a poster.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SHOTS = path.join(ROOT, "public", "screenshots");
const OUT = path.join(ROOT, "public", "videos");
const TMP = path.join(ROOT, ".video-frames");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const FFMPEG = "/opt/homebrew/bin/ffmpeg";

fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(TMP, { recursive: true, force: true });
fs.mkdirSync(TMP, { recursive: true });

const b64 = (file) => `data:image/png;base64,${fs.readFileSync(file).toString("base64")}`;

const scenes = [
  { shot: "modes-dark.png", step: "01", title: "One POS. Twelve industries.", sub: "Pick your business type and the whole app reshapes itself." },
  { shot: "pos-dark.png", step: "02", title: "Checkout that never waits.", sub: "Offline-first sales, split payments and held carts." },
  { shot: "scanner-dark.png", step: "03", title: "Your phone is the scanner.", sub: "Pair over shop Wi-Fi. No extra hardware." },
  { shot: "labels-dark.png", step: "04", title: "Inventory and labels, built in.", sub: "CSV import, brands, barcode and QR printing." },
  { shot: "dashboard-dark.png", step: "05", title: "Profit, in real time.", sub: "Revenue, margins, brands, staff and shifts." },
  { shot: null, step: "06", title: "Watch your store from anywhere.", sub: "Desktop + mobile owner app. Free trial coming soon." },
];

const logo = b64(path.join(ROOT, "public", "images", "logo-icon.png"));

function sceneHtml(scene) {
  const media = scene.shot
    ? `<div class="frame"><img src="${b64(path.join(SHOTS, scene.shot))}"/></div>`
    : `<div class="closing"><img class="logo" src="${logo}"/><div class="brand">InventoriMan</div><div class="cta">Start your free trial</div></div>`;
  return `<!doctype html><html><head><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;background:#07080c;font-family:-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif;color:#f8fafc;position:relative}
  .glow1{position:absolute;width:900px;height:900px;left:-300px;top:-380px;border-radius:50%;background:radial-gradient(circle,rgba(37,99,235,.38),transparent 65%)}
  .glow2{position:absolute;width:900px;height:900px;right:-320px;bottom:-420px;border-radius:50%;background:radial-gradient(circle,rgba(245,158,11,.26),transparent 65%)}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px}
  .copy{position:absolute;left:110px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center;gap:26px}
  .step{font:600 26px ui-monospace,Menlo,monospace;color:#f59e0b}
  h1{font-size:68px;line-height:1.05;font-weight:800;letter-spacing:-1.5px}
  p{font-size:30px;line-height:1.4;color:#cbd5e1}
  .bar{width:120px;height:6px;border-radius:3px;background:linear-gradient(90deg,#2563eb,#f59e0b)}
  .frame{position:absolute;right:90px;top:50%;transform:translateY(-50%) perspective(2400px) rotateY(-9deg);width:1120px;border-radius:22px;padding:12px;background:linear-gradient(145deg,#1f2533,#0d1018);box-shadow:0 60px 120px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08)}
  .frame img{display:block;width:100%;border-radius:12px}
  .closing{position:absolute;right:170px;top:50%;transform:translateY(-50%);width:900px;height:640px;border-radius:40px;background:linear-gradient(145deg,rgba(37,99,235,.18),rgba(245,158,11,.12));border:1px solid rgba(255,255,255,.1);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px}
  .logo{width:220px;height:220px;border-radius:48px;box-shadow:0 30px 80px rgba(37,99,235,.45)}
  .brand{font-size:72px;font-weight:800;letter-spacing:-1.5px}
  .cta{font-size:32px;font-weight:700;color:#07080c;background:#f59e0b;padding:18px 44px;border-radius:999px}
  .wm{position:absolute;left:110px;bottom:70px;display:flex;align-items:center;gap:16px;font-size:26px;font-weight:700;color:#e2e8f0}
  .wm img{width:44px;height:44px;border-radius:12px}
  </style></head><body>
  <div class="grid"></div><div class="glow1"></div><div class="glow2"></div>
  <div class="copy"><div class="step">${scene.step} / 06</div><div class="bar"></div><h1>${scene.title}</h1><p>${scene.sub}</p></div>
  ${media}
  <div class="wm"><img src="${logo}"/>InventoriMan</div>
  </body></html>`;
}

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const framePaths = [];
for (let i = 0; i < scenes.length; i++) {
  await page.setContent(sceneHtml(scenes[i]), { waitUntil: "load" });
  await page.waitForTimeout(150);
  const fp = path.join(TMP, `scene-${i}.png`);
  await page.screenshot({ path: fp });
  framePaths.push(fp);
}
await browser.close();

// ffmpeg: each scene 5.6s with gentle zoom, crossfade 0.6s => ~30s total
const FPS = 30;
const SCENE = 5.6;
const FADE = 0.6;
const frames = Math.round(SCENE * FPS);
const args = ["-y"];
framePaths.forEach((fp) => args.push("-i", fp));

const filters = [];
framePaths.forEach((_, i) => {
  filters.push(
    `[${i}:v]scale=3840:2160,zoompan=z='min(1+0.0007*on,1.12)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${frames}:s=1920x1080:fps=${FPS},setsar=1,format=yuv420p[v${i}]`,
  );
});
let prev = "v0";
for (let i = 1; i < framePaths.length; i++) {
  const offset = (SCENE - FADE) * i;
  const out = i === framePaths.length - 1 ? "vout" : `x${i}`;
  filters.push(`[${prev}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(2)}[${out}]`);
  prev = out;
}
const mp4 = path.join(OUT, "inventoriman-showcase.mp4");
args.push(
  "-filter_complex", filters.join(";"),
  "-map", "[vout]",
  "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-r", String(FPS),
  mp4,
);
execFileSync(FFMPEG, args, { stdio: "inherit" });

execFileSync(FFMPEG, ["-y", "-i", framePaths[0], "-frames:v", "1", "-update", "1", "-vf", "scale=1920:1080", "-q:v", "3", path.join(OUT, "poster.jpg")], { stdio: "inherit" });

// Video chapters start offsets for the player
const starts = framePaths.map((_, i) => Number(((SCENE - FADE) * i).toFixed(1)));
console.log("Chapter starts:", starts.join(", "));
fs.rmSync(TMP, { recursive: true, force: true });
console.log("Wrote", mp4);
