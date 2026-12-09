"use client";

// Comunicación entre los botones de la página y el formulario:
// rellena campos del formulario y desplaza la vista hasta él.

export type Prefill = Partial<{
  origen: string;
  destino: string;
  servicio: string;
  furgoneta: string;
  frecuencia: string;
}>;

export const PREFILL_EVENT = "bardal:prefill";

export function irAlFormulario(datos: Prefill = {}) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: datos }));
  const form = document.getElementById("presupuesto");
  if (form) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#presupuesto");
    window.setTimeout(() => {
      const primero = form.querySelector<HTMLElement>("[data-primer-campo]");
      primero?.focus({ preventScroll: true });
    }, reduce ? 0 : 500);
  }
}
