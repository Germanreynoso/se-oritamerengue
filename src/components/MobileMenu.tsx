"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { navegacion } from "@/config/negocio";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function MobileMenu() {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (evento: KeyboardEvent) => {
      if (evento.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("keydown", alPresionar);
    return () => document.removeEventListener("keydown", alPresionar);
  }, [abierto]);

  const Icono = abierto ? X : Menu;

  return (
    <div className="lg:hidden">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((valor) => !valor)}
        className="-mr-2 grid size-12 place-items-center rounded-xl text-bordo"
      >
        <Icono className="size-7" aria-hidden="true" />
      </button>
      <nav
        id="menu-movil"
        aria-label="Principal"
        hidden={!abierto}
        className="absolute inset-x-0 top-full border-b border-bordo/10 bg-crema px-(--margen) pb-6 pt-2 shadow-suave"
      >
        <ul>
          {navegacion.map(({ texto, href }) => (
            <li key={href} className="border-b border-bordo/10">
              <a href={href} onClick={() => setAbierto(false)} className="block py-3.5 font-serif text-2xl text-bordo">
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <WhatsAppButton href={enlaceWhatsApp()} className="mt-5 w-full">
          Hacé tu pedido
        </WhatsAppButton>
      </nav>
    </div>
  );
}
