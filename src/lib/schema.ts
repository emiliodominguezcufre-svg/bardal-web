import { z } from "zod";
import { FRECUENCIAS, FURGONETAS, SENTIDOS, SERVICIOS } from "@/content/formulario";

const texto = (max: number, mensaje: string) =>
  z.string().trim().min(1, mensaje).max(max, `Máximo ${max} caracteres.`);

const opcional = (max: number) => z.string().trim().max(max, `Máximo ${max} caracteres.`).optional().default("");

export const solicitudSchema = z.object({
  nombre: texto(100, "Escribe tu nombre."),
  empresa: opcional(120),
  email: z.string().trim().min(1, "Escribe tu correo electrónico.").pipe(z.email("Revisa el correo electrónico.")),
  telefono: z
    .string()
    .trim()
    .min(1, "Escribe un teléfono o WhatsApp.")
    .max(30, "Máximo 30 caracteres.")
    .regex(/^[+\d][\d\s().-]{6,}$/, "Revisa el teléfono."),
  servicio: z.enum(SERVICIOS, "Elige un servicio."),
  sentido: z.enum(SENTIDOS, "Elige el sentido del transporte."),
  origen: texto(150, "Indica el origen."),
  destino: texto(150, "Indica el destino."),
  fecha: z.string().trim().min(1, "Indica la fecha deseada.").regex(/^\d{4}-\d{2}-\d{2}$/, "Revisa la fecha."),
  fechaFlexible: z.boolean().default(false),
  furgoneta: z.enum(FURGONETAS, "Elige una furgoneta."),
  carga: texto(2000, "Cuéntanos qué hay que transportar."),
  embalaje: z.boolean().default(false),
  acceso: z.boolean().default(false),
  frecuencia: z.enum(FRECUENCIAS, "Elige la frecuencia."),
  privacidad: z.literal(true, "Debes aceptar la política de privacidad."),
  // Antispam: campo trampa que debe ir vacío.
  web: z.string().max(0).optional().default(""),
  turnstileToken: z.string().optional(),
});

export type Solicitud = z.infer<typeof solicitudSchema>;
export type SolicitudInput = z.input<typeof solicitudSchema>;

export function erroresPorCampo(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
