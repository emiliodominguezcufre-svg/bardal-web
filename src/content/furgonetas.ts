// Furgonetas. Las cifras de carga de las dos últimas están confirmadas por la empresa
// como peso máximo transportable. El resto de datos sigue pendiente ([CONFIRMAR]).
import { CONFIRMAR } from "./site";

export type Furgoneta = {
  id: "jumper" | "rampa-3000" | "trasera-3500";
  nombre: string;
  uso: string;
  datos: { etiqueta: string; valor: string }[];
  // Foto de la tarjeta. Mientras `foto` sea false se muestra una ilustración.
  // Las fotos actuales son imágenes de referencia generadas con IA: sustitúyelas por fotos
  // reales de la flota con el mismo nombre de archivo.
  imagen: string;
  foto: boolean;
  alt: string;
  opcionFormulario: string;
};

export const furgonetasIntro = {
  titulo: "Elige la furgoneta",
  subtitulo: "El tamaño de la furgoneta es uno de los factores del precio. Si no lo tienes claro, te aconsejamos.",
};

export const furgonetas: Furgoneta[] = [
  {
    id: "jumper",
    nombre: "Citroën Jumper L2H2",
    uso: "Cargas medianas en furgón de techo alto. Es la que ves en nuestros vídeos de WhatsApp.",
    datos: [
      { etiqueta: "Medidas útiles", valor: CONFIRMAR },
      { etiqueta: "Carga máxima", valor: CONFIRMAR },
    ],
    imagen: "/images/furgoneta-jumper.jpg",
    foto: true,
    alt: "Furgoneta blanca de techo alto aparcada en el paseo marítimo de Palma",
    opcionFormulario: "Citroën Jumper",
  },
  {
    id: "rampa-3000",
    nombre: "Furgoneta con rampa",
    uso: "Para carga pesada que se sube rodando: maquinaria, camillas, equipos.",
    datos: [
      { etiqueta: "Carga máxima", valor: "3.000 kg" },
      { etiqueta: "Medidas y modelo", valor: CONFIRMAR },
    ],
    imagen: "/images/furgoneta-rampa.jpg",
    foto: true,
    alt: "Furgoneta blanca con las puertas traseras abiertas y la rampa de carga desplegada",
    opcionFormulario: "3.000 kg con rampa",
  },
  {
    id: "trasera-3500",
    nombre: "Furgoneta con acceso trasero",
    uso: "Para volúmenes y pesos mayores, con carga por la parte trasera.",
    datos: [
      { etiqueta: "Carga máxima", valor: "3.500 kg" },
      { etiqueta: "Sistema de carga, medidas y modelo", valor: CONFIRMAR },
    ],
    imagen: "/images/furgoneta-trasera.jpg",
    foto: true,
    alt: "Furgoneta blanca grande con las puertas traseras abiertas y muebles protegidos y sujetos con cinchas",
    opcionFormulario: "3.500 kg",
  },
];
