import { Croissant } from "lucide-react";
import Image from "next/image";
import { ProductPrice } from "@/components/ProductPrice";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Producto } from "@/data/productos";
import { enlaceProducto } from "@/lib/whatsapp";

export function ProductCard({ producto }: { producto: Producto }) {
  const { nombre, descripcion, precios, foto, destacado = false } = producto;
  const etiqueta = `Consultar por ${nombre} en WhatsApp`;

  if (destacado) {
    return (
      <li className="sobre-bordo group col-span-2 grid overflow-hidden rounded-2xl bg-bordo text-crema shadow-suave sm:grid-cols-2">
        <Foto foto={foto} sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 94vw" className="sm:aspect-auto sm:h-full" />
        <div className="flex flex-col items-start justify-center p-6 lg:p-7">
          <h3 className="text-4xl leading-none lg:text-5xl">{nombre}</h3>
          <p className="mt-4">{descripcion}</p>
          <ProductPrice precios={precios} className="mb-6 mt-4 text-dorado" grande />
          <WhatsAppButton href={enlaceProducto(nombre)} variante="dorado" etiqueta={etiqueta}>
            Consultar
          </WhatsAppButton>
        </div>
      </li>
    );
  }

  return (
    <li className="group flex flex-col">
      <div className="overflow-hidden rounded-2xl shadow-suave">
        <Foto foto={foto} sizes="(min-width: 1024px) 300px, (min-width: 768px) 31vw, 46vw" />
      </div>
      <h3 className="mt-4 text-[1.35rem] leading-tight text-bordo lg:text-2xl">{nombre}</h3>
      <p className="mt-1.5 text-base leading-snug lg:text-lg">{descripcion}</p>
      <ProductPrice precios={precios} className="mb-4 mt-2.5 text-bordo" />
      <WhatsAppButton
        href={enlaceProducto(nombre)}
        variante="linea"
        tamano="sm"
        etiqueta={etiqueta}
        className="mt-auto w-full sm:w-auto sm:self-start"
      >
        Consultar
      </WhatsAppButton>
    </li>
  );
}

type FotoProps = { foto: Producto["foto"]; sizes: string; className?: string };

function Foto({ foto, sizes, className = "" }: FotoProps) {
  if (!foto) {
    return (
      <div aria-hidden="true" className={`grid aspect-4/5 place-items-center bg-crema-honda text-bordo ${className}`}>
        <Croissant className="size-2/5" strokeWidth={0.9} />
      </div>
    );
  }
  return (
    <div className={`relative aspect-4/5 overflow-hidden ${className}`}>
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-suave motion-safe:group-hover:scale-[1.04]"
      />
    </div>
  );
}
