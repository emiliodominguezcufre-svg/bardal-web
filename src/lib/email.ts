import { borrador } from "@/content/formulario";
import type { Solicitud } from "./schema";

export function formatearFecha(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function asunto(s: Solicitud) {
  return `Nueva solicitud: ${s.servicio} · ${s.origen} → ${s.destino} · ${formatearFecha(s.fecha)}`;
}

export function borradorRespuesta(s: Solicitud) {
  const extras = [s.embalaje ? borrador.embalaje : "", s.acceso ? borrador.acceso : ""]
    .filter(Boolean)
    .join(" ");
  return [
    `Hola ${s.nombre}:`,
    "",
    `Gracias por escribirnos. Para el traslado de ${s.carga} de ${s.origen} a ${s.destino} el ${formatearFecha(s.fecha)}, el presupuesto es de [PRECIO] € (IVA [IVA]).`,
    "",
    `El vehículo va reservado solo para vosotros: no es grupaje.${extras ? ` ${extras}` : ""}`,
    "",
    "Si os encaja, responded a este correo y bloqueamos la fecha.",
    "",
    "Un saludo,",
    "Bardal Transportes",
  ].join("\n");
}

export function filasResumen(s: Solicitud): [string, string][] {
  return [
    ["Nombre", s.nombre],
    ["Empresa", s.empresa || "—"],
    ["Correo", s.email],
    ["Teléfono / WhatsApp", s.telefono],
    ["Servicio", s.servicio],
    ["Sentido", s.sentido],
    ["Origen", s.origen],
    ["Destino", s.destino],
    ["Fecha deseada", `${formatearFecha(s.fecha)}${s.fechaFlexible ? " (flexible)" : " (no flexible)"}`],
    ["Furgoneta preferida", s.furgoneta],
    ["Carga (qué, medidas, peso)", s.carga],
    ["Embalaje profesional", s.embalaje ? "Sí" : "No"],
    ["Escaleras / elevador", s.acceso ? "Sí" : "No"],
    ["Frecuencia", s.frecuencia],
  ];
}

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function correoInternoTexto(s: Solicitud) {
  const resumen = filasResumen(s)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return `${resumen}\n\n──────────────\nBORRADOR DE RESPUESTA (revisa y envía)\n──────────────\n\n${borradorRespuesta(s)}\n`;
}

export function correoInternoHtml(s: Solicitud) {
  const filas = filasResumen(s)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#2E4A50;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#0E2A30;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="es"><body style="margin:0;padding:24px;background:#EAF3F1;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:640px;margin:0 auto;background:#fff;border-radius:12px;padding:24px;border:1px solid #D3DEDD">
<h1 style="margin:0 0 16px;font-size:20px;color:#0E2A30">${esc(asunto(s))}</h1>
<table style="border-collapse:collapse;font-size:14px;width:100%">${filas}</table>
<h2 style="margin:28px 0 8px;font-size:16px;color:#2F7A72">BORRADOR DE RESPUESTA (revisa y envía)</h2>
<pre style="margin:0;padding:16px;background:#EAF3F1;border-radius:8px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#0E2A30;white-space:pre-wrap">${esc(borradorRespuesta(s))}</pre>
</div></body></html>`;
}

export function correoAcuseTexto(s: Solicitud) {
  return `Hola ${s.nombre}:\n\nHemos recibido tu solicitud de transporte de ${s.origen} a ${s.destino}. Te responderemos con un presupuesto a medida lo antes posible.\n\nUn saludo,\nBardal Transportes`;
}
