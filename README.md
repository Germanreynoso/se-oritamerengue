# Señorita Merengue

Landing page con Next.js, TypeScript y Tailwind CSS.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # compilar para producción
```

## Qué editar

| Para cambiar | Archivo |
| --- | --- |
| WhatsApp, redes, zona, horario, email | `src/config/negocio.ts` |
| Productos, precios y categorías | `src/data/productos.ts` (fotos 4:5 en `public/productos`) |
| Opiniones de clientes | `src/data/testimonios.ts` (hoy son ejemplos) |
| Colores y tipografías | `src/app/globals.css` y `src/app/layout.tsx` |

## Publicar en Netlify

1. En Netlify: **Add new project > Import an existing project > GitHub** y elegir este repo.
2. Dejar la configuración que aparece (viene de `netlify.toml`) y tocar **Deploy**.

No hay variables obligatorias. Cada push a `main` vuelve a publicar el sitio.
Si se conecta un dominio propio, volver a publicar una vez para que el SEO y la
imagen al compartir usen la dirección nueva.

## Otras carpetas

- Las fotos `.jpeg` de la raíz son los originales; la web usa las de `public/`.
- `animacion/` tiene los archivos para rehacer el rogel animado. No se publica.
- `version-anterior/` es la primera versión, en HTML. No se publica.
