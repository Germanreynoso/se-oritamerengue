import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
const ruido = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.27*n3(p*2.1)+.15*n3(p*4.3)+.08*n3(p*8.7);}`;
// Textura por material: tostado irregular en la masa, brillo en el dulce, satén en el merengue
const pieles = {
  masa: { rough: 0.78, bump: 0.009, esc: 16, col: `vec3 q=vPo+vSe*vec3(3.1,0.,7.7);float r=length(vPo.xz);float m=fb(vec3(q.x,vPo.y*.4,q.z)*3.2);vec3 k=mix(vec3(.74,.39,.12),vec3(.86,.54,.22),smoothstep(.32,.62,m));float am=smoothstep(.57,.74,n3(vec3(q.x,0.,q.z)*8.5))*smoothstep(.35,.6,n3(vec3(q.z,3.,q.x)*3.1));k=mix(k,vec3(.40,.155,.04),am*.8);k=mix(k,vec3(.52,.235,.065),smoothstep(.80,1.02,r)*.6);k*=.9+.2*n3(vec3(q.x*6.,vPo.y*95.,q.z*6.));diffuseColor.rgb=k;` },
  dulce: { rough: 0.24, bump: 0.003, esc: 6, clear: 0.6, col: `diffuseColor.rgb=mix(vec3(.25,.075,.014),vec3(.40,.145,.032),fb(vPo*4.+vSe));` },
  merengue: { rough: 0.42, bump: 0.0025, esc: 10, sheen: 1, col: `diffuseColor.rgb=mix(vec3(.93,.80,.60),vec3(.985,.935,.85),smoothstep(0.,.16,vPo.y-vBa));` },
  loza: { rough: 0.22, bump: 0, esc: 1, clear: 0.7, col: `float r=length(vPo.xz);diffuseColor.rgb=mix(vec3(.95,.89,.78),vec3(.79,.43,.07),smoothstep(1.325,1.335,r));` },
};
let R, esc, cam, sol, piezas, acum, quad, W, H, ready;
window.preparar = async (w, h, b64) => {
  W = w; H = h;
  R = new T.WebGLRenderer({ antialias: false, alpha: true, preserveDrawingBuffer: true }); R.setSize(W, H, false); R.setClearColor(0, 0);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; document.body.append(R.domElement);
  esc = new T.Scene(); esc.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; esc.environmentIntensity = 0.2;
  const g = await new GLTFLoader().parseAsync(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer, "");
  esc.add(g.scene); piezas = {}; let i = 0;
  g.scene.traverse((o) => { if (!o.isMesh) return;
    if (o.name.startsWith("eje_")) { o.visible = false; return; }
    const p = pieles[o.material.name.split(".")[0]] ?? pieles.masa; const caja = new T.Box3().setFromBufferAttribute(o.geometry.attributes.position);
    const u = { vis: { value: 1 }, paso: { value: 0 }, sem: { value: i * 2.37 }, base: { value: caja.min.y } };
    const m = new T.MeshPhysicalMaterial({ roughness: p.rough, clearcoat: p.clear ?? 0, clearcoatRoughness: 0.2, sheen: p.sheen ?? 0, sheenRoughness: 0.5, sheenColor: new T.Color(0.25, 0.2, 0.15) });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vPo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPo=position;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vPo;uniform float vis,paso,sem,base;\n#define vSe sem\n#define vBa base\n${ruido}`)
        .replace("#include <color_fragment>", `#include <color_fragment>\nif(fract(paso*.618034+h3(vec3(gl_FragCoord.xy,1.)))>=vis)discard;\n${p.col}`)
        .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n{float e=.004;float a=fb(vPo*${p.esc.toFixed(1)}+sem);vec3 gr=vec3(fb((vPo+vec3(e,0,0))*${p.esc.toFixed(1)}+sem)-a,fb((vPo+vec3(0,e,0))*${p.esc.toFixed(1)}+sem)-a,fb((vPo+vec3(0,0,e))*${p.esc.toFixed(1)}+sem)-a)/e;normal=normalize(normal-${p.bump.toFixed(4)}*(viewMatrix*vec4(gr,0.)).xyz*2.);}`); };
    m.customProgramCacheKey = () => o.material.userData.k; m.userData.k = p.col; o.material = m; o.castShadow = o.receiveShadow = true;
    piezas[o.name] = { o, u, pos: o.position.clone(), rot: o.quaternion.clone() }; i++; });
  for (const c of g.animations) { const p = piezas[c.name]; if (!p) continue;
    const t = c.tracks.filter((t) => t.name.split(".")[0] === c.name); p.dur = c.duration;
    p.pista = t.map((t) => [t.name.split(".")[1], t.createInterpolant()]); }
  cam = new T.PerspectiveCamera(21, W / H, 1, 40); sol = new T.DirectionalLight(0xffffff, 1); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 1, far: 14 }); sol.shadow.normalBias = 0.012; sol.shadow.bias = -0.0006; esc.add(sol, sol.target); sol.target.position.y = 0.4;
  const o = { type: T.FloatType, depthBuffer: true }; acum = [new T.WebGLRenderTarget(W, H, o), new T.WebGLRenderTarget(W, H, o), new T.WebGLRenderTarget(W, H, o)];
  quad = (fs, u) => { const s = new T.Scene(); s.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "varying vec2 v;" + fs, depthTest: false, toneMapped: false, blending: T.NoBlending }))); return s; };
  window.suma = { a: { value: null }, b: { value: null } }; window.fin = { a: { value: null }, n: { value: 1 } };
  window.qS = quad("uniform sampler2D a,b;void main(){gl_FragColor=texture2D(a,v)+texture2D(b,v);}", suma);
  window.qF = quad(`uniform sampler2D a;uniform float n;vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec4 c=texture2D(a,v)/n;float al=clamp(c.a,0.,1.);vec3 k=al>0.?c.rgb/al:vec3(0.);k=ac(k*vec3(1.04,.97,.86));k=mix(k*12.92,1.055*pow(k,vec3(1./2.4))-.055,step(.0031308,k));gl_FragColor=vec4(k*al,al);}`, fin);
  return { clips: g.animations.length, piezas: Object.keys(piezas).length };
};
// inicio: { pieza: segundo en que arranca su clip }
window.cuadro = (t, inicio, N, giro, v) => {
  for (const [n, p] of Object.entries(piezas)) { const s = inicio[n]; if (s === undefined) { p.u.vis.value = 1; continue; }
    const l = Math.min(Math.max(t - s, 0), p.dur); for (const [k, it] of p.pista) { const a = it.evaluate(l); k === "position" ? p.o.position.fromArray(a) : k === "quaternion" ? p.o.quaternion.fromArray(a).normalize() : 0; }
    p.u.vis.value = t < s ? 0 : Math.min(1, (t - s) / (p.dur * 0.35)); p.o.visible = t > s; p.o.castShadow = p.u.vis.value > 0.5; }
  const el = (v.elev * Math.PI) / 180; cam.position.set(Math.sin(giro) * Math.cos(el) * v.d, v.y + Math.sin(el) * v.d, Math.cos(giro) * Math.cos(el) * v.d); cam.lookAt(0, v.y, 0);
  let [A, B, C] = acum; R.setRenderTarget(A); R.clear();
  for (let i = 0; i < N; i++) { const u = (i + 0.5) / N, f = i * 2.399963, clave = i % 5 < 3; let x, y, z, I;
    if (clave) { const r = 0.42 * Math.sqrt(u); x = -0.75 + r * Math.cos(f); y = 1.15 + r * Math.sin(f) * 0.5; z = 0.75 + r * Math.sin(f); I = 4.1; sol.color.setRGB(1, 0.93, 0.83); }
    else { const c = Math.sqrt(1 - u * 0.92), q = Math.sqrt(1 - c * c); x = q * Math.cos(f); y = c; z = q * Math.sin(f); I = 2.5; sol.color.setRGB(1, 0.9, 0.86); }
    const a = new T.Vector3(x, y, z).normalize().applyAxisAngle(new T.Vector3(0, 1, 0), giro).multiplyScalar(7); sol.position.set(a.x, a.y + 0.4, a.z); sol.intensity = I;
    for (const p of Object.values(piezas)) p.u.paso.value = i; cam.setViewOffset(W, H, ((i * 0.7549) % 1) - 0.5, ((i * 0.5698) % 1) - 0.5, W, H);
    R.setRenderTarget(B); R.clear(); R.render(esc, cam); suma.a.value = A.texture; suma.b.value = B.texture; R.setRenderTarget(C); R.render(qS, cam); [A, C] = [C, A]; }
  fin.a.value = A.texture; fin.n.value = N; R.setRenderTarget(null); R.clear(); R.render(qF, cam); return R.domElement.toDataURL("image/png");
};
