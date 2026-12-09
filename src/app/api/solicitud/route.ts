import { Resend } from "resend";
import { erroresPorCampo, solicitudSchema, type Solicitud } from "@/lib/schema";
import { asunto, correoAcuseTexto, correoInternoHtml, correoInternoTexto, formatearFecha } from "@/lib/email";
import { permitir } from "@/lib/rate-limit";

async function verificarTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile desactivado
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token, remoteip: ip });
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

async function guardarEnSheets(s: Solicitud) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return; // no configurado: se omite
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recibido: new Date().toISOString(),
        nombre: s.nombre,
        empresa: s.empresa,
        email: s.email,
        telefono: s.telefono,
        servicio: s.servicio,
        sentido: s.sentido,
        origen: s.origen,
        destino: s.destino,
        fecha: formatearFecha(s.fecha),
        fechaFlexible: s.fechaFlexible ? "Sí" : "No",
        furgoneta: s.furgoneta,
        carga: s.carga,
        embalaje: s.embalaje ? "Sí" : "No",
        acceso: s.acceso ? "Sí" : "No",
        frecuencia: s.frecuencia,
      }),
    });
  } catch (e) {
    console.error("No se pudo guardar en Google Sheets:", e);
  }
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "desconocida";

  if (!permitir(ip)) {
    return Response.json(
      { ok: false, error: "Has enviado varias solicitudes seguidas. Espera unos minutos o escríbenos por WhatsApp." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Solicitud no válida." }, { status: 400 });
  }

  // Honeypot: si el campo trampa viene relleno, respondemos OK sin hacer nada.
  if (json && typeof json === "object" && "web" in json && (json as { web?: unknown }).web) {
    return Response.json({ ok: true });
  }

  const parsed = solicitudSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ ok: false, errores: erroresPorCampo(parsed.error) }, { status: 422 });
  }
  const s = parsed.data;

  if (!(await verificarTurnstile(s.turnstileToken, ip))) {
    return Response.json({ ok: false, error: "No hemos podido verificar que no eres un robot." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.MAIL_TO;

  if (!apiKey || !from || !to) {
    console.error("Faltan RESEND_API_KEY, MAIL_FROM o MAIL_TO: la solicitud no se ha enviado por correo.");
    return Response.json(
      { ok: false, error: "El formulario aún no está configurado. Escríbenos por WhatsApp, por favor." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((x) => x.trim()),
    replyTo: s.email,
    subject: asunto(s),
    text: correoInternoTexto(s),
    html: correoInternoHtml(s),
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json(
      { ok: false, error: "No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp." },
      { status: 502 },
    );
  }

  await guardarEnSheets(s);

  if (process.env.SEND_ACK_EMAIL === "true") {
    const { error: ackError } = await resend.emails.send({
      from,
      to: s.email,
      replyTo: to.split(",")[0].trim(),
      subject: "Hemos recibido tu solicitud · Bardal Transportes",
      text: correoAcuseTexto(s),
    });
    if (ackError) console.error("Error en el acuse al cliente:", ackError);
  }

  return Response.json({ ok: true });
}
