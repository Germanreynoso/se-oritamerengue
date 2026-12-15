import { chromium } from "playwright-core"; import { build } from "esbuild"; import sharp from "sharp"; import { readFileSync, mkdirSync } from "node:fs";
const [, , glb, dir, modo = "prueba", w = "640", h = "600", n = "48"] = process.argv; mkdirSync(dir, { recursive: true });
const js = (await build({ entryPoints: ["escena.js"], bundle: true, write: false, format: "iife" })).outputFiles[0].text;
// Ritmo del armado, en segundos: capas parejas y después los copos casi juntos
export const inicio = {}; let t = 0.1; for (let i = 1; i < 7; i++) { inicio[`dulce_${i - 1}`] = t; inicio[`tapa_${i}`] = t + 0.2; t += 0.48; } inicio.merengue = t + 0.12; t += 0.5; for (let i = 0; i < 30; i++) inicio[`copo_${String(i).padStart(2, "0")}`] = t + i * 0.035; const total = t + 30 * 0.035 + 0.6;
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11", "--ignore-gpu-blocklist"] }); const p = await b.newPage(); p.on("console", (m) => /error/i.test(m.type()) && console.log(m.text().slice(0, 600))); p.on("pageerror", (e) => console.log("ERR", e.message));
await p.setContent("<body></body>"); await p.addScriptTag({ content: js });
console.log(await p.evaluate(([w, h, g]) => preparar(w, h, g), [+w, +h, readFileSync(glb).toString("base64")]), "total", total.toFixed(2));
const v = { elev: 17, d: 7.7, y: 0.74 }, idx = modo === "prueba" ? [0, 0.2, 0.5, 0.72, 0.86, 1] : Array.from({ length: +n }, (_, i) => i / (n - 1)); const t0 = Date.now();
for (const [i, u] of idx.entries()) { const url = await p.evaluate(([t, s, N, g, v]) => cuadro(t, s, N, g, v), [u * total, inicio, modo === "prueba" ? 60 : 90, -0.35 + u * 0.7, v]); await sharp(Buffer.from(url.split(",")[1], "base64")).png().toFile(`${dir}/${String(i).padStart(2, "0")}.png`); }
console.log(idx.length, "cuadros", Math.round((Date.now() - t0) / 1000) + " s"); await b.close();
if (modo === "prueba") { const W = +w, H = +h; await sharp({ create: { width: W * 3, height: H * 2, channels: 3, background: "#7b1126" } }).composite(idx.map((_, i) => ({ input: `${dir}/${String(i).padStart(2, "0")}.png`, left: (i % 3) * W, top: Math.floor(i / 3) * H }))).png().toFile(`${dir}/lamina.png`); }
