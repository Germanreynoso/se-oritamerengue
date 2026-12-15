# Animación del rogel

Modelo 3D hecho con [Sculta](https://github.com/wrong-nebula/sculta), animado con
[BoneDry](https://github.com/wrong-nebula/bonedry) y renderizado a imágenes con Three.js.
La web solo usa las imágenes de `public/rogel`; nada de esta carpeta se publica.

Para cambiar capas, copos o ritmo, copiar esta carpeta a una temporal y, con los dos
repos en el Escritorio:

```bash
npm install three esbuild playwright-core sharp
node modelo.mjs
node ~/Desktop/sculta/bin/sculta.mjs eval --strict --scene --out rogel.glb rogel.sculta
node ~/Desktop/bonedry/npm/bin/bonedry.mjs eval --out animado.glb rogel.bd
node render.mjs animado.glb cuadros full 960 900 48    # necesita Chrome
node empacar.mjs cuadros web                           # copiar web/480 y web/880 a public/rogel
```

`public/rogel/final.webp` es el último cuadro en 960 px. Si cambia la cantidad de cuadros,
actualizar `CUADROS` en `src/components/RogelArmado.tsx`.
