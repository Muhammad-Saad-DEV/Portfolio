// Take a sharp screenshot of any web page with Microsoft Edge (or Chrome), no extra packages needed.
//
// Usage:
//   node scripts/screenshot.mjs <url> <output.png> [--width 1440] [--height 900] [--wait 3000] [--eval "<js to run first>"] [--scale 2]
//
// Examples:
//   node scripts/screenshot.mjs https://example.com public/images/projects/carbee.png
//   node scripts/screenshot.mjs http://localhost:5173 public/images/projects/papertrail.png --eval "document.querySelector('article')?.click()"
//
// Tips: only screenshot PUBLIC pages, or use demo data. Never capture real customer data.

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

const args = process.argv.slice(2);
const [url, out] = args.filter((a, i) => !a.startsWith("--") && !(args[i - 1] || "").startsWith("--"));
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
if (!url || !out) {
  console.error("Usage: node scripts/screenshot.mjs <url> <output.png> [--width 1440] [--height 900] [--wait 3000] [--eval js] [--scale 2]");
  process.exit(1);
}
const width = Number(opt("width", 1440));
const height = Number(opt("height", 900));
const wait = Number(opt("wait", 3000));
const scale = Number(opt("scale", 2));
const evalJs = opt("eval", "");

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const exe = browsers.find(existsSync);
if (!exe) throw new Error("No Edge or Chrome found.");

const port = 9300 + Math.floor(Math.random() * 500);
const profile = join(tmpdir(), `shot-profile-${port}`);
const proc = spawn(exe, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
  `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getPageWs() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("Browser did not start.");
}

try {
  const ws = new WebSocket(await getPageWs());
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: width < 768 });
  await send("Page.navigate", { url });
  await sleep(wait);
  if (evalJs) {
    await send("Runtime.evaluate", { expression: evalJs, awaitPromise: true });
    await sleep(wait);
  }
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(data, "base64"));
  console.log(`Saved ${out} (${width * scale}x${height * scale})`);
  ws.close();
} finally {
  proc.kill();
  await sleep(500);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
