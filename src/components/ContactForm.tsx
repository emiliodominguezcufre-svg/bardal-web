"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";
import { FRECUENCIAS, FURGONETAS, SENTIDOS, SERVICIOS, formularioTextos as t } from "@/content/formulario";
import { erroresPorCampo, solicitudSchema } from "@/lib/schema";
import { PREFILL_EVENT, type Prefill } from "@/lib/prefill";
import { mensajesWhatsapp, whatsappUrl } from "@/lib/whatsapp";
import { WhatsappIcon } from "./Icons";

type Estado = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  servicio: string;
  sentido: string;
  origen: string;
  destino: string;
  fecha: string;
  fechaFlexible: boolean;
  furgoneta: string;
  carga: string;
  embalaje: boolean;
  acceso: boolean;
  frecuencia: string;
  privacidad: boolean;
  web: string;
};

const inicial: Estado = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  servicio: "",
  sentido: "",
  origen: "",
  destino: "",
  fecha: "",
  fechaFlexible: false,
  furgoneta: "",
  carga: "",
  embalaje: false,
  acceso: false,
  frecuencia: FRECUENCIAS[0],
  privacidad: false,
  web: "",
};

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { getResponse: (el?: string | HTMLElement) => string | undefined; reset: (el?: string | HTMLElement) => void };
  }
}

export function ContactForm() {
  const [d, setD] = useState<Estado>(inicial);
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [envio, setEnvio] = useState<"idle" | "enviando" | "ok" | "error">("idle");
  const [mensajeError, setMensajeError] = useState("");
  const resumenRef = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;

  // Recibe datos de otros botones de la página (portada, carrusel, furgonetas…)
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<Prefill>).detail || {};
      setEnvio((s) => (s === "ok" ? "idle" : s));
      setD((prev) => ({
        ...prev,
        ...(p.origen !== undefined && p.origen !== "" ? { origen: p.origen } : {}),
        ...(p.destino !== undefined && p.destino !== "" ? { destino: p.destino } : {}),
        ...(p.servicio ? { servicio: p.servicio } : {}),
        ...(p.furgoneta ? { furgoneta: p.furgoneta } : {}),
        ...(p.frecuencia ? { frecuencia: p.frecuencia } : {}),
      }));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const set = <K extends keyof Estado>(k: K, v: Estado[K]) => {
    setD((prev) => ({ ...prev, [k]: v }));
    if (errores[k]) setErrores((prev) => ({ ...prev, [k]: "" }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensajeError("");
    const token = turnstileSiteKey ? window.turnstile?.getResponse() : undefined;
    const datos = { ...d, turnstileToken: token };
    const parsed = solicitudSchema.safeParse(datos);
    if (!parsed.success) {
      setErrores(erroresPorCampo(parsed.error));
      setEnvio("idle");
      requestAnimationFrame(() => resumenRef.current?.focus());
      return;
    }
    setErrores({});
    setEnvio("enviando");
    try {
      const res = await fetch("/api/solicitud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errores?: Record<string, string> };
      if (res.ok && json.ok) {
        setEnvio("ok");
        setD(inicial);
        requestAnimationFrame(() => okRef.current?.focus());
      } else {
        if (json.errores) setErrores(json.errores);
        setMensajeError(json.error || t.error);
        setEnvio("error");
        requestAnimationFrame(() => resumenRef.current?.focus());
      }
    } catch {
      setMensajeError(t.error);
      setEnvio("error");
      requestAnimationFrame(() => resumenRef.current?.focus());
    } finally {
      if (turnstileSiteKey) window.turnstile?.reset();
    }
  };

  const err = (k: string) =>
    errores[k] ? (
      <p id={id(`${k}-error`)} className="error-campo">
        {errores[k]}
      </p>
    ) : null;

  const aria = (k: string) => ({
    "aria-invalid": errores[k] ? (true as const) : undefined,
    "aria-describedby": errores[k] ? id(`${k}-error`) : undefined,
  });

  const listaErrores = Object.entries(errores).filter(([, v]) => v);
  const waTexto = mensajesWhatsapp.ruta(d.origen, d.destino);

  if (envio === "ok") {
    return (
      <div ref={okRef} tabIndex={-1} className="rounded-2xl border border-linea bg-white p-8 text-center" role="status">
        <h3 className="text-2xl font-bold">{t.okTitulo}</h3>
        <p className="mx-auto mt-3 max-w-md text-lg text-secundario">{t.okTexto}</p>
        <button type="button" className="btn-borde mt-6" onClick={() => setEnvio("idle")}>
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <>
      {turnstileSiteKey && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      )}
      <form noValidate onSubmit={onSubmit} className="rounded-2xl border border-linea bg-white p-6 sm:p-8">
        {(listaErrores.length > 0 || mensajeError) && (
          <div
            ref={resumenRef}
            tabIndex={-1}
            role="alert"
            className="mb-6 rounded-xl border border-red-700/30 bg-red-50 p-4 text-red-800"
          >
            {mensajeError && <p className="font-semibold">{mensajeError}</p>}
            {listaErrores.length > 0 && (
              <>
                <p className="font-semibold">Revisa estos campos:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {listaErrores.map(([k, v]) => (
                    <li key={k}>
                      <a href={`#${id(k)}`} className="underline">
                        {v}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-4 text-lg font-bold">Tus datos</legend>
          <div>
            <label htmlFor={id("nombre")} className="etiqueta">
              Nombre <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("nombre")}
              data-primer-campo
              className="campo"
              autoComplete="name"
              required
              value={d.nombre}
              onChange={(e) => set("nombre", e.target.value)}
              {...aria("nombre")}
            />
            {err("nombre")}
          </div>
          <div>
            <label htmlFor={id("empresa")} className="etiqueta">
              Empresa <span className="font-normal text-secundario">(opcional)</span>
            </label>
            <input
              id={id("empresa")}
              className="campo"
              autoComplete="organization"
              value={d.empresa}
              onChange={(e) => set("empresa", e.target.value)}
              {...aria("empresa")}
            />
            {err("empresa")}
          </div>
          <div>
            <label htmlFor={id("email")} className="etiqueta">
              Correo electrónico <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("email")}
              type="email"
              className="campo"
              autoComplete="email"
              inputMode="email"
              required
              value={d.email}
              onChange={(e) => set("email", e.target.value)}
              {...aria("email")}
            />
            {err("email")}
          </div>
          <div>
            <label htmlFor={id("telefono")} className="etiqueta">
              Teléfono o WhatsApp <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("telefono")}
              type="tel"
              className="campo"
              autoComplete="tel"
              inputMode="tel"
              required
              value={d.telefono}
              onChange={(e) => set("telefono", e.target.value)}
              {...aria("telefono")}
            />
            {err("telefono")}
          </div>
        </fieldset>

        <fieldset className="mt-8 grid gap-5 border-t border-linea pt-6 sm:grid-cols-2">
          <legend className="sr-only">El transporte</legend>
          <p className="text-lg font-bold sm:col-span-2" aria-hidden="true">
            El transporte
          </p>
          <div>
            <label htmlFor={id("servicio")} className="etiqueta">
              Servicio <span aria-hidden="true">*</span>
            </label>
            <select
              id={id("servicio")}
              className="campo"
              required
              value={d.servicio}
              onChange={(e) => set("servicio", e.target.value)}
              {...aria("servicio")}
            >
              <option value="">Elige un servicio</option>
              {SERVICIOS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {err("servicio")}
          </div>
          <div>
            <label htmlFor={id("sentido")} className="etiqueta">
              Sentido <span aria-hidden="true">*</span>
            </label>
            <select
              id={id("sentido")}
              className="campo"
              required
              value={d.sentido}
              onChange={(e) => set("sentido", e.target.value)}
              {...aria("sentido")}
            >
              <option value="">Elige el sentido</option>
              {SENTIDOS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {err("sentido")}
          </div>
          <div>
            <label htmlFor={id("origen")} className="etiqueta">
              Origen <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("origen")}
              className="campo"
              required
              placeholder="Ciudad o dirección de recogida"
              value={d.origen}
              onChange={(e) => set("origen", e.target.value)}
              {...aria("origen")}
            />
            {err("origen")}
          </div>
          <div>
            <label htmlFor={id("destino")} className="etiqueta">
              Destino <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("destino")}
              className="campo"
              required
              placeholder="Ciudad o dirección de entrega"
              value={d.destino}
              onChange={(e) => set("destino", e.target.value)}
              {...aria("destino")}
            />
            {err("destino")}
          </div>
          <div>
            <label htmlFor={id("fecha")} className="etiqueta">
              Fecha deseada <span aria-hidden="true">*</span>
            </label>
            <input
              id={id("fecha")}
              type="date"
              className="campo"
              required
              value={d.fecha}
              onChange={(e) => set("fecha", e.target.value)}
              {...aria("fecha")}
            />
            {err("fecha")}
            <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-base">
              <input
                type="checkbox"
                className="h-5 w-5 accent-marca"
                checked={d.fechaFlexible}
                onChange={(e) => set("fechaFlexible", e.target.checked)}
              />
              La fecha es flexible
            </label>
          </div>
          <div>
            <label htmlFor={id("furgoneta")} className="etiqueta">
              Furgoneta preferida <span aria-hidden="true">*</span>
            </label>
            <select
              id={id("furgoneta")}
              className="campo"
              required
              value={d.furgoneta}
              onChange={(e) => set("furgoneta", e.target.value)}
              {...aria("furgoneta")}
            >
              <option value="">Elige una opción</option>
              {FURGONETAS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {err("furgoneta")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={id("carga")} className="etiqueta">
              Qué hay que transportar <span aria-hidden="true">*</span>
            </label>
            <p id={id("carga-ayuda")} className="mt-0.5 text-sm text-secundario">
              Cuéntanos qué es y, si puedes, medidas y peso aproximados.
            </p>
            <textarea
              id={id("carga")}
              className="campo min-h-32"
              required
              value={d.carga}
              onChange={(e) => set("carga", e.target.value)}
              aria-invalid={errores.carga ? true : undefined}
              aria-describedby={[id("carga-ayuda"), errores.carga ? id("carga-error") : ""].filter(Boolean).join(" ")}
            />
            {err("carga")}
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base">
              <input
                type="checkbox"
                className="h-5 w-5 accent-marca"
                checked={d.embalaje}
                onChange={(e) => set("embalaje", e.target.checked)}
              />
              Necesito embalaje profesional
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base">
              <input
                type="checkbox"
                className="h-5 w-5 accent-marca"
                checked={d.acceso}
                onChange={(e) => set("acceso", e.target.checked)}
              />
              Hay escaleras o necesito elevador
            </label>
          </div>
          <fieldset className="sm:col-span-2">
            <legend className="etiqueta">Frecuencia</legend>
            <div className="mt-1 flex flex-wrap gap-x-6">
              {FRECUENCIAS.map((f) => (
                <label key={f} className="flex min-h-11 cursor-pointer items-center gap-3 text-base">
                  <input
                    type="radio"
                    name={id("frecuencia")}
                    className="h-5 w-5 accent-marca"
                    value={f}
                    checked={d.frecuencia === f}
                    onChange={() => set("frecuencia", f)}
                  />
                  {f}
                </label>
              ))}
            </div>
          </fieldset>
        </fieldset>

        {/* Campo trampa antispam: oculto para personas */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Web
            <input tabIndex={-1} autoComplete="off" value={d.web} onChange={(e) => set("web", e.target.value)} />
          </label>
        </div>

        <div className="mt-8 border-t border-linea pt-6">
          <label htmlFor={id("privacidad")} className="flex cursor-pointer items-start gap-3 text-base">
            <input
              id={id("privacidad")}
              type="checkbox"
              className="mt-0.5 h-5 w-5 shrink-0 accent-marca"
              required
              checked={d.privacidad}
              onChange={(e) => set("privacidad", e.target.checked)}
              {...aria("privacidad")}
            />
            <span>
              He leído y acepto la{" "}
              <a href="/privacidad" className="font-semibold text-marca underline underline-offset-2">
                política de privacidad
              </a>
              . <span aria-hidden="true">*</span>
            </span>
          </label>
          {err("privacidad")}

          {turnstileSiteKey && <div className="cf-turnstile mt-5" data-sitekey={turnstileSiteKey} data-language="es" />}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn-marca" disabled={envio === "enviando"} aria-disabled={envio === "enviando"}>
              {envio === "enviando" ? t.enviando : t.enviar}
            </button>
            <p className="text-sm text-secundario">Los campos con * son obligatorios.</p>
          </div>
        </div>
      </form>

      <div className="mt-6 text-center">
        <a href={whatsappUrl(waTexto)} target="_blank" rel="noopener noreferrer" className="btn-borde bg-white">
          <WhatsappIcon />
          {t.whatsapp}
        </a>
      </div>
    </>
  );
}
