"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { enlaceWhatsApp } from "@/lib/whatsapp";

/** En celular y tablet, aparece cuando no hay otro botón principal de pedido a la vista. */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const aLaVista = new Set<Element>();
    const observador = new IntersectionObserver((entradas) => {
      for (const { target, isIntersecting } of entradas) {
        if (isIntersecting) aLaVista.add(target);
        else aLaVista.delete(target);
      }
      setVisible(aLaVista.size === 0);
    });
    for (const elemento of document.querySelectorAll("[data-cta]")) observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return (
    <a
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 inline-flex min-h-14 items-center gap-2.5 rounded-2xl bg-whatsapp px-5 font-bold text-white shadow-suave transition-opacity duration-200 lg:hidden ${visible ? "opacity-100" : "invisible opacity-0"}`}
    >
      <WhatsAppIcon className="size-6" />
      Hacé tu pedido
    </a>
  );
}
