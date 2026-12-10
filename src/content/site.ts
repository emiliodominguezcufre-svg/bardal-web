// Datos generales de la empresa y textos comunes.
// Todo lo marcado como "[CONFIRMAR]" está pendiente de que la empresa lo facilite.

export const CONFIRMAR = "[CONFIRMAR]";

export const empresa = {
  nombre: "Bardal Transportes",
  lema: "No vendemos kilómetros. Vendemos tranquilidad y gestión.",
  ciudad: "Palma de Mallorca",
  whatsapp: {
    visible: "610 834 704",
    internacional: "34610834704",
  },
  email: CONFIRMAR,
  razonSocial: CONFIRMAR,
  nif: CONFIRMAR,
  direccion: CONFIRMAR,
  horario: CONFIRMAR,
};

// URL pública de la web (para sitemap, Open Graph y datos estructurados).
// Se define con la variable de entorno NEXT_PUBLIC_SITE_URL.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const seo = {
  title: "Bardal Transportes · Transporte express en exclusiva Mallorca – península",
  description:
    "Transporte express entre Palma de Mallorca y la península, en los dos sentidos. Una furgoneta solo para tu carga, sin grupaje. Yates, villas de lujo, eventos y más. Pide presupuesto.",
};

// Logos en /public/brand/. Con `disponible: false` se muestra un logo provisional.
export const logo = {
  disponible: true,
  badge: "/brand/badge.png", // insignia circular (cabecera oscura y pie)
  mark: "/brand/mark.png", // versión horizontal con fondo transparente (pendiente)
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Furgonetas", href: "#furgonetas" },
  { label: "Embalaje", href: "#embalaje" },
  { label: "Cómo reservar", href: "#como-reservar" },
];

export const portada = {
  titular: "No vendemos kilómetros. Vendemos tranquilidad y gestión.",
  subtitulo:
    "Transporte express entre Mallorca y la península, en los dos sentidos. Una furgoneta para ti, sin grupaje.",
  tarjeta: {
    titulo: "Pide tu presupuesto",
    recogida: "Recogida",
    recogidaPlaceholder: "Ej.: Palma, Port Adriano…",
    entrega: "Entrega",
    entregaPlaceholder: "Ej.: Madrid, Barcelona…",
    boton: "Quiero mi presupuesto",
  },
  // Foto de fondo. Cuando el archivo exista en /public/images/hero-tramuntana.jpg,
  // pon `disponible: true` y rellena el crédito.
  imagen: {
    disponible: false,
    src: "/images/hero-tramuntana.jpg",
    alt: "Amanecer sobre la Serra de Tramuntana, Mallorca",
    credito: "Foto: Markus Voetter en Unsplash",
    creditoUrl: "https://unsplash.com/photos/silhouette-photo-of-mountain-f6FdIjVW5ow",
  },
  // Vídeo en bucle opcional (sustituye a la foto). Pon `disponible: true` cuando exista.
  video: {
    disponible: false,
    src: "/video/hero.mp4",
    poster: "/images/hero-tramuntana.jpg",
  },
};

export const ventajas = [
  "Una furgoneta, un solo cliente",
  "Nunca grupaje",
  "Embalaje profesional",
  "Presupuesto a medida por escrito",
];

export const embalaje = {
  titulo: "Embalaje profesional",
  texto:
    "Lo delicado viaja protegido. Si tu carga lo necesita, el embalaje profesional va en el presupuesto, con su coste aparte y por escrito.",
  // Imagen de referencia generada con IA; sustitúyela por una foto propia cuando la tengas.
  imagen: "/images/embalaje.jpg",
  alt: "Dos operarios protegen una mesa con mantas de mudanza y un cuadro con film estirable",
};

export const pasos = [
  {
    titulo: "Cuéntanos tu envío",
    texto: "Rellena el formulario con origen, destino y qué hay que llevar.",
  },
  {
    titulo: "Recibes tu presupuesto",
    texto: "Te respondemos con un presupuesto a medida lo antes posible.",
  },
  {
    titulo: "Confirmas la fecha",
    texto: "Bloqueamos el día para ti.",
  },
  {
    titulo: "Tu transporte, en exclusiva",
    texto: "La furgoneta va solo con tu carga.",
  },
];

export const recurrentes = {
  titulo: "¿Envíos que se repiten?",
  texto:
    "Si necesitas transportar cada semana o cada mes, lo organizamos contigo con una salida fija. Cada viaje sigue siendo solo para ti.",
  boton: "Hablar de envíos recurrentes",
};
