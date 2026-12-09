"use client";

import { useState } from "react";
import { portada } from "@/content/site";
import { irAlFormulario } from "@/lib/prefill";
import { ArrowIcon } from "./Icons";

export function QuickQuote() {
  const t = portada.tarjeta;
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");

  return (
    <form
      className="w-full rounded-2xl bg-white p-5 shadow-2xl shadow-black/30 sm:p-6"
      aria-labelledby="pide-presupuesto"
      onSubmit={(e) => {
        e.preventDefault();
        irAlFormulario({ origen: origen.trim(), destino: destino.trim() });
      }}
    >
      <h2 id="pide-presupuesto" className="text-xl font-bold text-verde-oscuro">
        {t.titulo}
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <label className="etiqueta">
          {t.recogida}
          <input
            className="campo font-normal"
            name="recogida"
            autoComplete="off"
            placeholder={t.recogidaPlaceholder}
            value={origen}
            onChange={(e) => setOrigen(e.target.value)}
          />
        </label>
        <label className="etiqueta">
          {t.entrega}
          <input
            className="campo font-normal"
            name="entrega"
            autoComplete="off"
            placeholder={t.entregaPlaceholder}
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="btn-marca mt-4 w-full">
        {t.boton}
        <ArrowIcon />
      </button>
    </form>
  );
}
