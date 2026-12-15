/**
 * Catálogo. Para sumar un producto: guardar la foto vertical (4:5) en
 * public/productos y agregar un bloque a la lista.
 */
export const categorias = [
  { id: "facturas", nombre: "Facturas y medialunas" },
  { id: "tortas", nombre: "Tortas y postres" },
  { id: "alfajores", nombre: "Alfajores artesanales" },
  { id: "pan-dulce", nombre: "Pan dulce" },
  { id: "budines", nombre: "Budines y queques" },
  { id: "panes", nombre: "Panes caseros" },
] as const;

export type CategoriaId = (typeof categorias)[number]["id"];

export type Producto = {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: CategoriaId;
  /** Sin foto, la tarjeta muestra una ilustración. */
  foto?: { src: string; alt: string };
  /** Ocupa el doble de ancho. Conviene que haya uno solo. */
  destacado?: boolean;
};

export const productos: Producto[] = [
  {
    id: "torta-rogel",
    nombre: "Torta rogel",
    descripcion: "Capas finas y crocantes, mucho dulce de leche y copos de merengue arriba.",
    categoria: "tortas",
    foto: { src: "/productos/torta-rogel.webp", alt: "Torta rogel entera, con capas de dulce de leche y copos de merengue" },
    destacado: true,
  },
  {
    id: "pan-dulce",
    nombre: "Pan dulce",
    descripcion: "Glaseado y con frutas abrillantadas, adentro y arriba.",
    categoria: "pan-dulce",
    foto: { src: "/productos/pan-dulce.webp", alt: "Pan dulce glaseado con frutas abrillantadas en su molde de papel" },
  },
  {
    id: "alfajores-maicena",
    nombre: "Alfajores de maicena",
    descripcion: "Tapitas que se deshacen, rellenas con dulce de leche.",
    categoria: "alfajores",
    foto: { src: "/productos/alfajores-maicena.webp", alt: "Alfajores de maicena rellenos con dulce de leche" },
  },
  {
    id: "tiramisu",
    nombre: "Tiramisú",
    descripcion: "Capas de bizcocho, café y crema.",
    categoria: "tortas",
    foto: { src: "/productos/tiramisu.webp", alt: "Porción de tiramisú sobre un plato con corazones azules" },
  },
  {
    id: "budines",
    nombre: "Budines",
    descripcion: "Limón, chocolate, vainilla, pasas de uva o naranja.",
    categoria: "budines",
    foto: { src: "/productos/budines.webp", alt: "Budines recién horneados en moldes de papel" },
  },
  {
    id: "facturas-medialunas",
    nombre: "Facturas y medialunas",
    descripcion: "Para el desayuno o la merienda.",
    categoria: "facturas",
  },
  {
    id: "torta-duraznos",
    nombre: "Torta con duraznos",
    descripcion: "Cubierta a espátula, con gajos de durazno arriba.",
    categoria: "tortas",
    foto: { src: "/productos/torta-duraznos.webp", alt: "Torta con cubierta blanca y gajos de durazno en el centro" },
  },
  {
    id: "budin-limon",
    nombre: "Budín de limón glaseado",
    descripcion: "Con glasé y ralladura de limón por encima.",
    categoria: "budines",
    foto: { src: "/productos/budin-limon.webp", alt: "Budín de limón con glasé y ralladura" },
  },
  {
    id: "pancitos",
    nombre: "Pancitos caseros",
    descripcion: "Dorados arriba, tiernos en el medio.",
    categoria: "panes",
    foto: { src: "/productos/pancitos.webp", alt: "Pancitos caseros dorados en un plato con corazones azules" },
  },
  {
    id: "budin-chocolate",
    nombre: "Budín de chocolate",
    descripcion: "En forma de rosca, con azúcar impalpable.",
    categoria: "budines",
    foto: { src: "/productos/budin-chocolate.webp", alt: "Budín de chocolate en forma de rosca con azúcar impalpable" },
  },
  {
    id: "pan-de-molde",
    nombre: "Pan de molde casero",
    descripcion: "Para tostadas, sándwiches o manteca y nada más.",
    categoria: "panes",
    foto: { src: "/productos/pan-de-molde.webp", alt: "Pan de molde casero entero" },
  },
];
