import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function WhatsAppCTA() {
  return (
    <section
      data-cta
      aria-labelledby="titulo-pedido"
      className="sobre-bordo relative grid overflow-clip bg-bordo text-crema lg:min-h-[38rem] lg:grid-cols-2"
    >
      <div className="relative h-[86vw] max-h-[30rem] lg:h-auto lg:max-h-none">
        <Image
          src="/productos/pancitos.webp"
          alt="Pancitos caseros recién horneados, servidos en un plato"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[50%_30%]"
        />
        <svg viewBox="0 0 80 800" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-y-0 -right-px hidden h-full w-20 text-bordo lg:block">
          <path fill="currentColor" d="M80 0H42c-22 62-32 110-14 178 18 66 30 102 8 172-20 64-36 104-18 178 18 70 32 108 12 176-10 34-12 62-4 96h54Z" />
        </svg>
        <svg viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-8 w-full text-bordo lg:hidden">
          <path fill="currentColor" d="M0 40V20c38-14 74-16 116-4 46 13 78 18 124 4 52-16 98-16 160 2v18Z" />
        </svg>
      </div>
      <div className="flex flex-col items-start justify-center px-(--margen) pb-16 pt-8 lg:py-20 lg:pl-12">
        <h2 id="titulo-pedido" className="max-w-xl text-[clamp(2.7rem,5.6vw,5rem)] leading-[.98] tracking-[-.015em]">
          Llevá el sabor artesanal a tu mesa.
        </h2>
        <p className="mt-5 max-w-md lg:text-xl">Contanos qué querés y para cuándo. Coordinamos todo por WhatsApp.</p>
        <WhatsAppButton href={enlaceWhatsApp()} variante="dorado" tamano="lg" className="mt-8 w-full sm:w-auto">
          Hacé tu pedido por WhatsApp
        </WhatsAppButton>
      </div>
    </section>
  );
}
