/**
 * CONTENIDO DE EJEMPLO. No son opiniones reales.
 * Reemplazar por mensajes de clientes (con su permiso) y poner esEjemplo en false.
 * Para ocultar la sección hasta tenerlas: mostrarTestimonios = false.
 */
export const mostrarTestimonios: boolean = true;

export type Testimonio = {
  id: string;
  texto: string;
  nombre: string;
  pedido: string;
  esEjemplo: boolean;
};

export const testimonios: Testimonio[] = [
  { id: "1", texto: "Acá va la opinión de quien pidió una torta para su cumpleaños.", nombre: "Nombre del cliente", pedido: "Producto que pidió", esEjemplo: true },
  { id: "2", texto: "Acá va un mensaje corto que te hayan mandado por WhatsApp.", nombre: "Nombre del cliente", pedido: "Producto que pidió", esEjemplo: true },
  { id: "3", texto: "Acá va el comentario de alguien que ya volvió a pedir.", nombre: "Nombre del cliente", pedido: "Producto que pidió", esEjemplo: true },
];
