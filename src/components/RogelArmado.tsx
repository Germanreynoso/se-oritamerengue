"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { OrganicDivider } from "@/components/OrganicDivider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { enlaceProducto } from "@/lib/whatsapp";

const CUADROS = 48;
/** Tiene que coincidir con la regla .armado de globals.css. */
const CONDICION = "(prefers-reduced-motion: no-preference) and (min-height: 34rem)";

/** Primero cuadros salteados y después los intermedios: se puede ver completa antes de terminar de bajar. */
const ordenDeCarga = [8, 4, 2, 1].flatMap((salto, i, saltos) =>
  Array.from({ length: CUADROS }, (_, n) => n).filter((n) => n % salto === 0 && (i === 0 || n % saltos[i - 1] !== 0)),
);

/**
 * El rogel se arma a medida que se baja. Si no se puede animar (movimiento reducido,
 * ahorro de datos o sin JavaScript) queda la imagen de la torta terminada.
 */
export function RogelArmado() {
  const seccion = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const $seccion = seccion.current;
    const $lienzo = lienzo.current;
    const ctx = $lienzo?.getContext("2d");
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!$seccion || !$lienzo || !ctx || connection?.saveData) return;

    const permitido = window.matchMedia(CONDICION);
    const cuadros: (HTMLImageElement | undefined)[] = [];
    let avance = -1;
    let dibujado = -1;
    let pedido = 0;
    let activo = true;
    let cargando = false;

    const objetivo = () => {
      const { top, height } = $seccion.getBoundingClientRect();
      const alto = window.innerHeight;
      // Arranca poco antes de fijarse y termina con margen para ver la torta entera
      return Math.min(1, Math.max(0, (alto * 0.3 - top) / (height - alto * 0.95)));
    };

    const dibujar = () => {
      const ideal = Math.round(avance * (CUADROS - 1));
      let n = ideal;
      for (let d = 0; d < CUADROS; d++) {
        if (cuadros[ideal - d]) { n = ideal - d; break; }
        if (cuadros[ideal + d]) { n = ideal + d; break; }
      }
      const cuadro = cuadros[n];
      if (!cuadro || n === dibujado) return;
      if ($lienzo.width !== cuadro.naturalWidth) {
        $lienzo.width = cuadro.naturalWidth;
        $lienzo.height = cuadro.naturalHeight;
      }
      ctx.clearRect(0, 0, $lienzo.width, $lienzo.height);
      ctx.drawImage(cuadro, 0, 0);
      dibujado = n;
      // En el último cuadro se ve la imagen final, que tiene más definición
      $seccion.dataset.armado = n === CUADROS - 1 ? "listo" : "en-curso";
    };

    const paso = () => {
      const meta = objetivo();
      avance = avance < 0 || Math.abs(meta - avance) < 0.002 ? meta : avance + (meta - avance) * 0.2;
      dibujar();
      pedido = avance === meta ? 0 : requestAnimationFrame(paso);
    };
    const actualizar = () => {
      if (permitido.matches && !pedido) pedido = requestAnimationFrame(paso);
    };

    const cargar = async () => {
      if (cargando) return;
      cargando = true;
      const carpeta = window.matchMedia("(min-width: 1024px)").matches ? 880 : 480;
      const cola = [...ordenDeCarga];
      const bajar = async () => {
        for (let n = cola.shift(); n !== undefined && activo; n = cola.shift()) {
          const img = new window.Image();
          img.src = `/rogel/${carpeta}/${String(n).padStart(2, "0")}.webp`;
          try {
            await img.decode();
            cuadros[n] = img;
            actualizar();
          } catch {
            // Si un cuadro no baja, se usa el más cercano
          }
        }
      };
      await Promise.all(Array.from({ length: 6 }, bajar));
    };

    const cerca = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (isIntersecting && permitido.matches) {
          cargar();
          window.addEventListener("scroll", actualizar, { passive: true });
          actualizar();
        } else {
          window.removeEventListener("scroll", actualizar);
        }
      },
      { rootMargin: "120% 0px" },
    );
    cerca.observe($seccion);
    window.addEventListener("resize", actualizar);

    return () => {
      activo = false;
      cerca.disconnect();
      cancelAnimationFrame(pedido);
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", actualizar);
    };
  }, []);

  return (
    <section ref={seccion} aria-labelledby="titulo-rogel" className="armado sobre-bordo text-crema">
      <OrganicDivider className="text-bordo" />
      <div className="armado-cuerpo -mt-px bg-bordo">
        <div className="armado-escena contenedor flex flex-col gap-6 pb-8 pt-10 lg:grid lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-10 lg:py-16">
          <div className="max-lg:contents">
            <div>
              <h2 id="titulo-rogel" className="text-[clamp(2.5rem,6vw,4.8rem)] leading-[.98] tracking-[-.015em]">
                Así se arma un rogel
              </h2>
              <p className="mt-3 max-w-md lg:mt-5 lg:text-xl">
                Masa fina y crocante, dulce de leche entre capa y capa, y copos de merengue para terminar.
              </p>
            </div>
            <div data-cta className="max-lg:order-last lg:mt-9">
              <WhatsAppButton href={enlaceProducto("Torta rogel")} variante="dorado" tamano="lg" className="w-full sm:w-auto">
                Consultar por el rogel
              </WhatsAppButton>
            </div>
          </div>
          <div className="armado-torta relative aspect-[16/15] max-lg:mx-auto max-lg:w-full max-lg:max-w-xl md:max-lg:max-w-3xl">
            <Image
              src="/rogel/final.webp"
              alt="Ilustración de una torta rogel terminada: capas de masa, dulce de leche y copos de merengue"
              fill
              sizes="(min-width: 1024px) 55vw, 92vw"
              className="object-contain"
            />
            <canvas ref={lienzo} aria-hidden="true" className="absolute inset-0 size-full object-contain" />
          </div>
        </div>
      </div>
      <OrganicDivider className="-mt-px text-bordo" invertido />
    </section>
  );
}
