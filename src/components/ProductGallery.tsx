"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { type CategoriaId, categorias, productos } from "@/data/productos";

type Filtro = CategoriaId | "todos";

const opciones: { id: Filtro; nombre: string }[] = [{ id: "todos", nombre: "Todo" }, ...categorias];

export function ProductGallery() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const visibles = filtro === "todos" ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <section id="productos" aria-labelledby="titulo-productos" className="contenedor py-16 lg:py-28">
      <h2 id="titulo-productos" className="text-[clamp(2.5rem,6vw,4.5rem)] leading-none tracking-[-.015em] text-bordo">
        ¿Qué se te antoja hoy?
      </h2>
      <p className="mt-4 max-w-2xl lg:text-xl">
        Elegí, tocá “Consultar” y te respondemos por WhatsApp con precio y disponibilidad.
      </p>

      <div
        role="group"
        aria-label="Filtrar por categoría"
        className="-mx-(--margen) mt-7 flex gap-2 overflow-x-auto px-(--margen) py-1.5 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
      >
        {opciones.map(({ id, nombre }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filtro === id}
            onClick={() => setFiltro(id)}
            className="min-h-11 shrink-0 rounded-xl border border-bordo/25 px-4 font-bold text-bordo transition-colors hover:border-bordo aria-pressed:border-bordo aria-pressed:bg-bordo aria-pressed:text-crema"
          >
            {nombre}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visibles.length === 1 ? "1 producto" : `${visibles.length} productos`}
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:mt-10 lg:grid-cols-4 lg:gap-y-14">
        {visibles.map((producto) => (
          <ProductCard key={producto.id} producto={producto} />
        ))}
      </ul>
    </section>
  );
}
