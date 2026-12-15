import { Clock, type LucideIcon, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { navegacion, negocio } from "@/config/negocio";
import { enlaceWhatsApp } from "@/lib/whatsapp";

const redes = [
  { nombre: "Instagram", href: negocio.redes.instagram, Icono: InstagramIcon },
  { nombre: "Facebook", href: negocio.redes.facebook, Icono: FacebookIcon },
];

const datos: { texto: string; Icono: LucideIcon }[] = [
  { texto: negocio.contacto.zona, Icono: MapPin },
  { texto: negocio.contacto.horario, Icono: Clock },
  { texto: negocio.contacto.email, Icono: Mail },
].filter(({ texto }) => texto !== "");

const fila = "flex min-h-11 items-center gap-3";
const enlace = `${fila} decoration-dorado decoration-2 underline-offset-4 hover:underline`;

export function Footer() {
  return (
    <footer id="contacto" data-cta className="sobre-bordo bg-bordo-hondo pb-10 pt-14 text-crema lg:pt-16">
      <div className="contenedor grid gap-10 md:grid-cols-[2fr_1fr_1.2fr]">
        <div>
          <Image src="/marca/letras-crema.webp" alt={negocio.nombre} width={821} height={245} sizes="240px" className="h-auto w-60" />
          <p className="mt-5 font-mano text-2xl text-dorado">{negocio.eslogan}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul>
            {navegacion.slice(0, 3).map(({ texto, href }) => (
              <li key={href}>
                <a href={href} className={enlace}>
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="sr-only">Contacto</h2>
          <ul>
            <li>
              <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className={enlace}>
                <WhatsAppIcon className="size-5" /> {negocio.whatsapp.visible}
              </a>
            </li>
            {redes.map(({ nombre, href, Icono }) => (
              <li key={nombre}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className={enlace}>
                    <Icono className="size-5" /> {nombre}
                  </a>
                ) : (
                  <span className={`${fila} text-crema/75`}>
                    <Icono className="size-5" /> {nombre} (pronto)
                  </span>
                )}
              </li>
            ))}
            {datos.map(({ texto, Icono }) => (
              <li key={texto} className={fila}>
                <Icono className="size-5 shrink-0" aria-hidden="true" /> {texto}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
