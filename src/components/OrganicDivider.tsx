type Props = { className?: string; invertido?: boolean };

/** Borde irregular, como papel cortado a mano. Toma el color con text-*. */
export function OrganicDivider({ className = "", invertido = false }: Props) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none block h-7 w-full md:h-12 ${invertido ? "rotate-180" : ""} ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 60V31c46-13 88-20 141-13 61 8 92 27 158 23 72-4 103-32 178-33 69-1 109 25 176 29 74 4 118-24 190-27 66-3 104 19 168 24 70 5 109-18 176-19 60-1 97 17 147 16 41-1 72-7 106-14v43Z"
      />
    </svg>
  );
}
