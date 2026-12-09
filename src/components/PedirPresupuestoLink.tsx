"use client";

import { irAlFormulario, type Prefill } from "@/lib/prefill";
import { ArrowIcon } from "./Icons";

export function PedirPresupuestoLink({
  servicio,
  furgoneta,
  etiqueta,
  texto = "Pedir presupuesto",
}: {
  servicio?: string;
  furgoneta?: string;
  etiqueta: string;
  texto?: string;
}) {
  const datos: Prefill = {};
  if (servicio) datos.servicio = servicio;
  if (furgoneta) datos.furgoneta = furgoneta;
  return (
    <a
      href="#presupuesto"
      onClick={(e) => {
        e.preventDefault();
        irAlFormulario(datos);
      }}
      className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-verde-oscuro underline decoration-marca decoration-2 underline-offset-4 hover:text-marca"
    >
      {texto}
      <span className="sr-only">: {etiqueta}</span>
      <ArrowIcon className="h-4 w-4" />
    </a>
  );
}
