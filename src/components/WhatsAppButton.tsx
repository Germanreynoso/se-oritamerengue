import { WhatsAppIcon } from "@/components/icons";

const variantes = {
  bordo: "bg-bordo text-crema hover:bg-bordo-hondo",
  dorado: "bg-dorado text-bordo-hondo hover:bg-[#f0c266]",
  linea: "border-2 border-bordo/80 text-bordo hover:bg-bordo hover:text-crema",
};

const tamanos = {
  sm: "min-h-11 px-4 text-base",
  md: "min-h-12 px-6 text-lg",
  lg: "min-h-15 px-7 text-xl",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: keyof typeof variantes;
  tamano?: keyof typeof tamanos;
  className?: string;
  /** Para lectores de pantalla, cuando el texto visible se repite. */
  etiqueta?: string;
};

export function WhatsAppButton({ href, children, variante = "bordo", tamano = "md", className = "", etiqueta }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={etiqueta}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl py-2 text-center font-bold leading-tight transition duration-200 motion-safe:active:scale-[.97] ${variantes[variante]} ${tamanos[tamano]} ${className}`}
    >
      <WhatsAppIcon className="size-[1.25em] shrink-0" />
      <span>{children}</span>
    </a>
  );
}
