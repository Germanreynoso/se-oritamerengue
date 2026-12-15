import { testimonios } from "@/data/testimonios";

export function Testimonials() {
  return (
    <section aria-labelledby="titulo-testimonios" className="contenedor py-14 lg:py-24">
      <h2 id="titulo-testimonios" className="text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-.015em] text-bordo">
        Lo que dicen quienes ya probaron
      </h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-bordo/15 lg:mt-14">
        {testimonios.map(({ id, texto, nombre, pedido, esEjemplo }) => (
          <li key={id} className="md:px-8 md:first:pl-0 md:last:pr-0">
            <figure className="flex h-full flex-col">
              {esEjemplo ? (
                <p className="mb-4 self-start rounded-md border border-dashed border-dorado-hondo px-2.5 py-0.5 text-base font-bold text-dorado-hondo">
                  Ejemplo, texto a reemplazar
                </p>
              ) : null}
              <blockquote className="font-mano text-3xl leading-snug text-bordo">“{texto}”</blockquote>
              <figcaption className="mt-auto pt-5">
                <span className="block font-bold">{nombre}</span>
                <span className="block text-base">{pedido}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
