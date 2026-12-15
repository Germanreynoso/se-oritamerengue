import Image from "next/image";
import { MobileMenu } from "@/components/MobileMenu";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { navegacion, negocio } from "@/config/negocio";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-bordo/10 bg-crema bg-[url(/marca/papel.webp)] bg-size-[320px]">
      <div className="contenedor flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#inicio" className="shrink-0">
          <Image
            src="/marca/letras-bordo.webp"
            alt={`${negocio.nombre}, inicio`}
            width={821}
            height={245}
            sizes="190px"
            loading="eager"
            className="h-12 w-auto lg:h-14"
          />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {navegacion.map(({ texto, href }) => (
            <a
              key={href}
              href={href}
              className="py-2 font-bold text-bordo decoration-dorado decoration-3 underline-offset-8 hover:underline"
            >
              {texto}
            </a>
          ))}
          <WhatsAppButton href={enlaceWhatsApp()} tamano="sm">
            Hacé tu pedido
          </WhatsAppButton>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
