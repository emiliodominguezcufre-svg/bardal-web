import { empresa } from "@/content/site";

export function whatsappUrl(texto?: string) {
  const base = `https://wa.me/${empresa.whatsapp.internacional}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

export const mensajesWhatsapp = {
  general: "Hola, quiero un presupuesto de transporte.",
  ruta: (origen: string, destino: string) =>
    origen || destino
      ? `Hola, quiero un presupuesto de transporte de ${origen || "…"} a ${destino || "…"}`
      : "Hola, quiero un presupuesto de transporte.",
  servicio: (servicio: string) => `Hola, quiero un presupuesto de transporte para ${servicio.toLowerCase()}.`,
  recurrentes: "Hola, quiero hablar de envíos recurrentes.",
};
