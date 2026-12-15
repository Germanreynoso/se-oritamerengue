import { negocio } from "@/config/negocio";

/** Enlace de WhatsApp con un mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = negocio.whatsapp.mensajeGeneral): string {
  return `https://wa.me/${negocio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace para consultar por un producto puntual. */
export function enlaceProducto(nombre: string): string {
  return enlaceWhatsApp(`Hola! Quisiera consultar por ${nombre}.`);
}
