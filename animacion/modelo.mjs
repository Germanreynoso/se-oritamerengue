// Genera rogel.sculta: capas onduladas, dulce de leche y copos. Z hacia arriba, metros.
import { writeFileSync } from "node:fs";
const N = 7, PASO = 0.118;
let s = 7; const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const f = (n) => +n.toFixed(4);
const p = (x, y, z) => `(${f(x)},${f(y)},${f(z)})`;
const onda = (fases, t, a) => a * (Math.sin(3 * t + fases[0]) * 0.5 + Math.sin(5 * t + fases[1]) * 0.3 + Math.sin(9 * t + fases[2]) * 0.2);
const fases = () => [az() * 6.28, az() * 6.28, az() * 6.28];
const out = [];
for (let i = 0; i < N; i++) {
  const b = fases(), v = fases(), z = i * PASO, R = 1 + (az() - 0.5) * 0.05;
  // Tapa: hoja fina y ondulada, con el borde apenas levantado por el horno
  const filas = [0.004, 0.12, 0.3, 0.5, 0.7, 0.85, 0.95, 1].map((r) => "[" + Array.from({ length: 72 }, (_, k) => {
    const t = (k / 72) * Math.PI * 2, rr = r * R * (1 + onda(b, t, 0.035) * r);
    return p(rr * Math.cos(t), rr * Math.sin(t), z + onda(v, t, 0.034) * r ** 4);
  }).join(",") + "]");
  out.push(`tapa_${i} = sheet([${filas.join(",")}], t=0.042, closed=true) | smooth(50) | mat("masa", color=(0.80,0.56,0.31), roughness=0.85)`);
  if (i === N - 1) continue;
  const d = fases(), secc = [[0.012, 0.9], [0.03, 0.965], [0.055, 0.985], [0.08, 0.975], [0.105, 0.92]].map(([h, r]) =>
    `(${f(z + h)},[${Array.from({ length: 72 }, (_, k) => { const t = (k / 72) * Math.PI * 2, rr = r * (1 + onda(d, t, 0.06)); return `(${f(rr * Math.cos(t))},${f(rr * Math.sin(t))})`; }).join(",")}])`);
  out.push(`dulce_${i} = loft([${secc.join(",")}], segs=96) | smooth(60) | mat("dulce", color=(0.42,0.17,0.05), roughness=0.22)`);
}
out.unshift('plato = revolve([(0,-0.1),(0.72,-0.1),(0.8,-0.085),(1.2,-0.035),(1.36,0.012),(1.375,0.03),(1.355,0.036),(1.18,-0.005),(0.8,-0.04),(0,-0.04)], segs=96) | smooth(50) | mat("loza", color=(0.98,0.95,0.88), roughness=0.25)');
for (let i = 1; i < N; i++) out.push(`eje_${i} = box(1.2,1.2,1.2,at=(0,0,${f(i * PASO)})) | mat("eje", color=(1,0,1))`);
const T = (N - 1) * PASO + 0.02, m = fases();
out.push(`merengue = loft([${[[0, 0.9], [0.04, 0.99], [0.1, 1.0], [0.16, 0.95], [0.2, 0.82]].map(([h, r]) => `(${f(T + h)},[${Array.from({ length: 72 }, (_, k) => { const t = (k / 72) * 6.28319, rr = r * (1 + onda(m, t, 0.04)); return `(${f(rr * Math.cos(t))},${f(rr * Math.sin(t))})`; }).join(",")}])`).join(",")}], segs=96) | smooth(60) | mat("merengue", color=(0.97,0.95,0.90), roughness=0.45)`);
// Copos: gota de revolución con la punta doblada, en anillos de afuera hacia el centro
const perfil = [[0, 0], [0.15, 0.005], [0.205, 0.045], [0.222, 0.1], [0.212, 0.155], [0.175, 0.21], [0.12, 0.258], [0.072, 0.3], [0.038, 0.345], [0.015, 0.39], [0, 0.42]];
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
const fino = perfil.slice(0, -1).flatMap((q, i) => [0, 1, 2].map((k) => [0, 1].map((e) => f(Math.max(0, cr((perfil[i - 1] ?? q)[e], q[e], perfil[i + 1][e], (perfil[i + 2] ?? perfil[i + 1])[e], k / 3)))))).concat([perfil.at(-1)]);
let n = 0;
for (const [r, c] of [[0.84, 16], [0.5, 10], [0.17, 4]]) for (let k = 0; k < c; k++) {
  const t = (k / c) * 6.28319 + r * 5 + (az() - 0.5) * 0.12, e = 0.92 + az() * 0.28, h = 0.85 + az() * 0.4;
  out.push(`copo_${String(n++).padStart(2, "0")} = revolve([${fino.map(([a, b]) => `(${a},${b})`).join(",")}], segs=40) | deform("bend", axis=z, angle=${f(14 + az() * 26)}) | scale(${f(e)},${f(e)},${f(e * h)}) | rot(0,0,${f(az() * 360)}) | move(${f(r * Math.cos(t))},${f(r * Math.sin(t))},${f(T + 0.15)}) | smooth(60) | mat("merengue", color=(0.97,0.95,0.90), roughness=0.45)`);
}
// Rig y clips para BoneDry: un clip por pieza; el orden y el ritmo los pone el render
const b = ['rig = load("rogel.glb") | rig_from_parts(root="plato", name="rogel", density=600)', '  | joint("f_tapa_0", parent="plato", child="tapa_0", type="fixed")'], clips = [];
const baja = (pieza, hijo, alto, extra = "") => { b.push(`  | joint("s_${pieza}", parent="plato", child="${hijo}", type="slider", anchor=(0,0,0), axis=(0,0,1), range=(-0.1,3))`);
  clips.push(`c_${pieza} = rig | animate(name="${pieza}", duration=0.6, fps=30, loop=false) | actuate("s_${pieza}", from=${f(alto)}, to=0, ease="cubic")${extra}`); };
for (let i = 1; i < N; i++) { const a = az() * 6.28;
  baja(`dulce_${i - 1}`, `dulce_${i - 1}`, 0.35);
  baja(`tapa_${i}`, `eje_${i}`, 0.95, ` | actuate("h_tapa_${i}", from=${f((i % 2 ? 1 : -1) * (9 + az() * 6))}, to=0, ease="cubic")`);
  b.push(`  | joint("h_tapa_${i}", parent="eje_${i}", child="tapa_${i}", type="hinge", anchor=(0,0,${f(i * PASO)}), axis=(${f(Math.cos(a))},${f(Math.sin(a))},0))`); }
baja("merengue", "merengue", 0.7);
for (let i = 0; i < n; i++) { const c = `copo_${String(i).padStart(2, "0")}`; baja(c, c, 0.55); }
writeFileSync("rogel.bd", b.join("\n") + "\n" + clips.join("\n") + `\npack = pack_clips([${clips.map((c) => c.split(" ")[0]).join(", ")}])\n`);
writeFileSync("rogel.sculta", out.join("\n") + "\n"); console.log(out.length, "piezas");
