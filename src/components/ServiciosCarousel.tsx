"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { serviciosPremium } from "@/content/servicios";
import { irAlFormulario } from "@/lib/prefill";
import { ArrowIcon, CheckIcon } from "./Icons";
import { IlustracionEvento, IlustracionVilla, IlustracionYate } from "./Ilustraciones";

const ilustraciones: Record<string, (p: { className?: string }) => React.ReactNode> = {
  yates: IlustracionYate,
  villas: IlustracionVilla,
  eventos: IlustracionEvento,
};

// Carrusel propio y accesible: flechas, puntos, teclado y deslizar en móvil. Sin autoplay.
export function ServiciosCarousel() {
  const total = serviciosPremium.length;
  const [actual, setActual] = useState(0);
  const pista = useRef<HTMLDivElement>(null);
  const programatico = useRef(false);

  const ir = useCallback(
    (i: number) => {
      const destino = (i + total) % total;
      setActual(destino);
      const el = pista.current;
      if (el) {
        programatico.current = true;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollTo({ left: destino * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
        window.setTimeout(() => (programatico.current = false), reduce ? 50 : 600);
      }
    },
    [total],
  );

  // Sincroniza el índice cuando el usuario desliza con el dedo.
  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    let t: number | undefined;
    const onScroll = () => {
      if (programatico.current) return;
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        const i = Math.round(el.scrollLeft / el.clientWidth);
        setActual(Math.max(0, Math.min(total - 1, i)));
      }, 80);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [total]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      ir(actual + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      ir(actual - 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Servicios premium"
      onKeyDown={onKeyDown}
      className="relative"
    >
      <div
        ref={pista}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {serviciosPremium.map((s, i) => {
          const Ilus = ilustraciones[s.id];
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${total}: ${s.etiqueta}`}
              aria-hidden={i !== actual}
              inert={i !== actual}
              className="w-full shrink-0 snap-start"
            >
              <article className="grid overflow-hidden rounded-2xl bg-verde-oscuro text-white md:grid-cols-2">
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <p className="text-sm font-semibold tracking-wide text-menta uppercase">{s.etiqueta}</p>
                  <h3 className="mt-3 text-2xl leading-tight font-bold text-balance sm:text-3xl">{s.titular}</h3>
                  <ul className="mt-6 space-y-3">
                    {s.vinetas.map((v) => (
                      <li key={v} className="flex gap-3 text-base text-white/90">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-menta" />
                        {v}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <button
                      type="button"
                      className="btn-menta"
                      onClick={() => irAlFormulario({ servicio: s.servicioFormulario })}
                    >
                      Pedir presupuesto
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
                <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[360px]">
                  {s.imagen ? (
                    <Image src={s.imagen} alt={s.alt ?? ""} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  ) : (
                    Ilus && <Ilus className="absolute inset-0 h-full w-full object-cover" />
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1" role="group" aria-label="Elegir diapositiva">
          {serviciosPremium.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => ir(i)}
              aria-label={`Ver ${s.etiqueta}`}
              aria-current={i === actual ? "true" : undefined}
              className="group flex h-11 min-w-11 items-center justify-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  i === actual ? "w-8 bg-marca" : "w-2.5 bg-linea group-hover:bg-secundario/50"
                }`}
              />
            </button>
          ))}
          <span className="sr-only" aria-live="polite">
            {`Diapositiva ${actual + 1} de ${total}: ${serviciosPremium[actual].etiqueta}`}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => ir(actual - 1)}
            aria-label="Servicio anterior"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-linea bg-white text-verde-oscuro transition-colors hover:border-marca hover:text-marca"
          >
            <ArrowIcon dir="left" />
          </button>
          <button
            type="button"
            onClick={() => ir(actual + 1)}
            aria-label="Servicio siguiente"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-marca text-white transition-colors hover:bg-[#276861]"
          >
            <ArrowIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
