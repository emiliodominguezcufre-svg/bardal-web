import Image from "next/image";
import { empresa, logo } from "@/content/site";

// Mientras no estén los archivos de logo en /public/brand/, se muestra una versión provisional.
export function Logo({ variante = "claro", tamano = 64 }: { variante?: "claro" | "oscuro"; tamano?: number }) {
  if (logo.disponible) {
    return (
      <Image
        src={logo.badge}
        alt={empresa.nombre}
        width={tamano}
        height={tamano}
        style={{ width: tamano, height: tamano }}
        className="rounded-full"
        preload={tamano < 80}
      />
    );
  }
  const texto = variante === "claro" ? "text-white" : "text-verde-oscuro";
  return (
    <span className={`flex items-center gap-2.5 ${texto}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#2F7A72" />
        <circle cx="24" cy="24" r="18.5" fill="none" stroke="#5CD0B6" strokeWidth="1.5" />
        <text
          x="24"
          y="31"
          textAnchor="middle"
          fontSize="21"
          fontWeight="700"
          fill="#ffffff"
          fontFamily="var(--font-instrument), sans-serif"
        >
          B
        </text>
      </svg>
      <span className="leading-none">
        <span className="block text-lg font-bold tracking-tight">Bardal</span>{" "}
        <span className="block text-xs font-semibold tracking-[0.18em] uppercase opacity-80">Transportes</span>
      </span>
    </span>
  );
}
