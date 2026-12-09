"use client";

import { irAlFormulario } from "@/lib/prefill";
import { ArrowIcon } from "./Icons";

export function RecurrentesBoton({ texto }: { texto: string }) {
  return (
    <button type="button" className="btn-menta" onClick={() => irAlFormulario({ frecuencia: "Recurrente" })}>
      {texto}
      <ArrowIcon />
    </button>
  );
}
