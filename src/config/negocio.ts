type Negocio = {
  nombre: string;
  rubro: string;
  eslogan: string;
  descripcion: string;
  whatsapp: { numero: string; visible: string; mensajeGeneral: string };
  redes: { instagram: string; facebook: string };
  contacto: { zona: string; horario: string; email: string };
};

/**
 * Datos del emprendimiento. Todo lo que cambia con el tiempo se edita acá.
 * Los datos de contacto vacíos ("") no se muestran; las redes vacías
 * aparecen con la aclaración "(pronto)".
 */
export const negocio: Negocio = {
  nombre: "Señorita Merengue",
  rubro: "Pastelería artesanal",
  eslogan: "Se aceptan antojos, reclamos no",
  descripcion:
    "Tortas, alfajores, pan dulce, budines y panes caseros. Hacé tu pedido por WhatsApp.",

  whatsapp: {
    /** Formato internacional, solo dígitos: 54 + 9 + característica + número. */
    numero: "5493812523747",
    visible: "+54 9 3812 52-3747",
    mensajeGeneral: "Hola! Quisiera hacer un pedido.",
  },

  /** Pegar la dirección completa, por ejemplo "https://www.instagram.com/usuario". */
  redes: {
    instagram: "",
    facebook: "",
  },

  contacto: {
    zona: "",
    horario: "",
    email: "",
  },
};

export const navegacion = [
  { texto: "Inicio", href: "#inicio" },
  { texto: "Productos", href: "#productos" },
  { texto: "Nosotros", href: "#nosotros" },
  { texto: "Contacto", href: "#contacto" },
];

/**
 * Dirección pública, para SEO y la imagen al compartir. Netlify la completa sola
 * con la variable URL. Se puede forzar con NEXT_PUBLIC_SITE_URL.
 */
export const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000";
