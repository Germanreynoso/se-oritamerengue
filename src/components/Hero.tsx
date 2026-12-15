import Image from "next/image";
import { OrganicDivider } from "@/components/OrganicDivider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-clip">
      <PanelBordo />
      <div className="contenedor grid lg:min-h-[min(calc(100svh-5rem),52rem)] lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-6">
        <div className="pb-8 pt-9 lg:py-16">
          <h1 className="text-[clamp(3.1rem,15vw,5rem)] leading-[.95] tracking-[-.02em] text-bordo lg:text-[clamp(4rem,6.3vw,6.2rem)]">
            Panadería artesanal
          </h1>
          <p className="mt-3 font-mano text-[clamp(1.65rem,8vw,2.9rem)] leading-tight text-dorado-hondo lg:mt-5 lg:text-[clamp(1.9rem,2.8vw,2.6rem)]">
            Sabor casero, hecho con amor.
          </p>
          <p className="mt-3 max-w-md lg:mt-5 lg:text-xl">
            Disfrutá de nuestros productos artesanales, elaborados con dedicación y el sabor de siempre.
          </p>
          <div data-cta className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 lg:mt-9">
            <WhatsAppButton href={enlaceWhatsApp()} tamano="lg">
              Hacé tu pedido ahora
            </WhatsAppButton>
            <a
              href="#productos"
              className="py-2 font-bold text-bordo underline decoration-dorado decoration-3 underline-offset-8 hover:decoration-bordo"
            >
              Ver productos
            </a>
          </div>
        </div>
        <div className="relative pb-16 pt-4 lg:-ml-2 lg:-mr-14 lg:pb-16 lg:pt-8">
          <Image
            src="/marca/mesa.webp"
            alt="Torta rogel, tiramisú, alfajores de maicena y pan dulce de Señorita Merengue"
            width={1643}
            height={1399}
            sizes="(min-width: 1344px) 800px, (min-width: 1024px) 60vw, 94vw"
            preload
            fetchPriority="high"
            className="servir mx-auto h-auto w-full max-w-xl lg:max-w-none"
          />
        </div>
      </div>
      <OrganicDivider className="absolute inset-x-0 -bottom-px text-crema" />
    </section>
  );
}

const bordeEscritorio =
  "c-58 70-90 128-66 214 26 92 96 128 84 226-11 90-104 130-112 222-5 56 20 98 52 138";
const bordeCelular = "c40-26 78-34 122-18 48 18 76 34 126 18 54-18 92-38 152-14";

/** Mancha bordó con filete dorado: a la derecha en escritorio, abajo en celular. */
function PanelBordo() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <svg viewBox="0 0 800 800" preserveAspectRatio="none" className="absolute inset-y-0 right-0 hidden h-full w-[54%] lg:block">
        <path className="fill-bordo" d={`M150 0${bordeEscritorio}H800V0Z`} />
        <path className="fill-none stroke-dorado" strokeWidth="2.5" vectorEffect="non-scaling-stroke" d={`M122 0${bordeEscritorio}`} />
      </svg>
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[clamp(15rem,62vw,27rem)] w-full lg:hidden">
        <path className="fill-bordo" d={`M0 52${bordeCelular}V300H0Z`} />
        <path className="fill-none stroke-dorado" strokeWidth="2" vectorEffect="non-scaling-stroke" d={`M0 38${bordeCelular}`} />
      </svg>
    </div>
  );
}
