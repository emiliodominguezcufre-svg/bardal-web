// Opciones y textos del formulario "Cuéntanos tu envío".

export const SERVICIOS = [
  "Yates",
  "Villas de lujo",
  "Eventos",
  "Maquinaria",
  "Cocinas (fabricantes)",
  "Servicios sociales",
  "Material médico",
  "Otro",
] as const;

export const SENTIDOS = ["Palma → península", "Península → Palma"] as const;

export const FURGONETAS = [
  "Citroën Jumper",
  "3.000 kg con rampa",
  "3.500 kg",
  "No lo sé, aconsejadme",
] as const;

export const FRECUENCIAS = ["Envío único", "Recurrente"] as const;

export const formularioTextos = {
  titulo: "Cuéntanos tu envío",
  subtitulo: "Te respondemos con un presupuesto a medida, por escrito. Sin compromiso.",
  enviar: "Enviar solicitud",
  enviando: "Enviando…",
  okTitulo: "Solicitud recibida",
  okTexto:
    "Gracias. Hemos recibido tus datos y te responderemos con un presupuesto a medida lo antes posible.",
  error: "No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
  whatsapp: "O escríbenos por WhatsApp",
};

// Textos del borrador de respuesta que recibe la empresa.
export const borrador = {
  embalaje: "Incluimos embalaje profesional, con su coste indicado aparte.",
  acceso: "Hay escaleras o elevador: lo valoramos aparte y por escrito.",
};
