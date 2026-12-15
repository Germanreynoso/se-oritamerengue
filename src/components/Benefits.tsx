import { CookingPot, Heart, type LucideIcon, MessageCircleHeart, Wheat } from "lucide-react";
import Image from "next/image";
import { OrganicDivider } from "@/components/OrganicDivider";
import { negocio } from "@/config/negocio";

const beneficios: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: Wheat, titulo: "Ingredientes de calidad", texto: "Elegidos con cuidado para cada receta." },
  { icono: Heart, titulo: "Hecho con amor", texto: "Amasado, relleno y decorado a mano." },
  { icono: CookingPot, titulo: "Recetas artesanales", texto: "Con los tiempos que pide lo casero." },
  { icono: MessageCircleHeart, titulo: "Atención personalizada", texto: "Nos escribís y armamos tu pedido con vos." },
];

export function Benefits() {
  return (
    <section id="nosotros" aria-labelledby="titulo-nosotros">
      <OrganicDivider className="text-crema-honda" />
      <div className="bg-crema-honda py-12 lg:py-20">
        <div className="contenedor grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <Image
            src="/marca/logo.webp"
            alt={`Logo de ${negocio.nombre}, ${negocio.rubro.toLowerCase()}`}
            width={900}
            height={900}
            sizes="(min-width: 1024px) 460px, 72vw"
            className="mx-auto h-auto w-[min(72vw,20rem)] rounded-full ring-2 ring-dorado ring-offset-8 ring-offset-crema-honda lg:w-full lg:max-w-md"
          />
          <div>
            <h2 id="titulo-nosotros" className="text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[-.015em] text-bordo">
              De nuestra cocina a tu casa
            </h2>
            <ul className="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:gap-y-11">
              {beneficios.map(({ icono: Icono, titulo, texto }) => (
                <li key={titulo}>
                  <Icono className="size-10 text-bordo" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-3 text-2xl leading-tight text-bordo">{titulo}</h3>
                  <p className="mt-1.5 max-w-xs">{texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <OrganicDivider className="text-crema-honda" invertido />
    </section>
  );
}
