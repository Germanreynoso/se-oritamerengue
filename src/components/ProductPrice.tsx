import type { Precio } from "@/data/productos";

/** 4500 -> "$4.500". Sin Intl, para que servidor y navegador escriban lo mismo. */
const enPesos = (monto: number) => `$${String(monto).replace(/\B(?=(\d{3})+$)/g, ".")}`;

type Props = { precios?: Precio[]; className?: string; grande?: boolean };

export function ProductPrice({ precios = [], className = "", grande = false }: Props) {
  if (precios.length === 0) {
    return <p className={`text-base font-bold ${className}`}>Precio a consultar</p>;
  }

  const tamano = grande ? "text-4xl" : "text-xl lg:text-2xl";

  if (precios.length === 1) {
    const [{ monto, detalle, desde }] = precios;
    return (
      <p className={`flex flex-wrap items-baseline gap-x-2 leading-tight ${className}`}>
        {desde ? <span className="text-base">Desde</span> : null}
        <span className={`font-bold lining-nums ${tamano}`}>{enPesos(monto)}</span>
        {detalle ? <span className="text-base">{detalle}</span> : null}
      </p>
    );
  }

  return (
    <dl className={`w-full max-w-60 text-base leading-snug ${className}`}>
      {precios.map(({ monto, detalle, desde }) => (
        <div key={detalle ?? monto} className="flex items-baseline justify-between gap-x-3">
          <dt>{detalle}</dt>
          <dd className="font-bold lining-nums tabular-nums lg:text-lg">
            {desde ? "Desde " : ""}
            {enPesos(monto)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
