// Servicios de transporte. Edita aquí los textos.

export type ServicioPremium = {
  id: string;
  etiqueta: string;
  titular: string;
  vinetas: [string, string, string];
  // Imagen opcional. Si no existe, se muestra una ilustración de marca.
  // Las actuales son imágenes de referencia generadas con IA.
  imagen?: string;
  alt?: string;
  servicioFormulario: string;
};

export const serviciosIntro = {
  titulo: "Servicios de transporte",
  subtitulo: "Tres sectores donde somos más fuertes. En todos, el transporte es solo para ti.",
};

export const serviciosPremium: ServicioPremium[] = [
  {
    id: "yates",
    etiqueta: "Yates",
    titular: "Repuestos y material para yates, en la fecha que lo necesitas",
    vinetas: [
      "Repuestos, herramientas y equipos de a bordo",
      "Entrega en la marina o el puerto que indiques",
      "Una furgoneta solo para tu pedido",
    ],
    imagen: "/images/servicio-yates.jpg",
    alt: "Dos operarios cargan una hélice y repuestos náuticos en una furgoneta en un astillero, con un yate en varadero al fondo",
    servicioFormulario: "Yates",
  },
  {
    id: "villas",
    etiqueta: "Villas de lujo",
    titular: "Muebles y decoración que llegan como salieron",
    vinetas: [
      "Protección y embalaje profesional",
      "Entrega con cita en la villa",
      "Desmontaje o elevador: aparte y por escrito",
    ],
    imagen: "/images/servicio-villas.jpg",
    alt: "Dos operarios entregan un sofá protegido con mantas en una villa mallorquina de piedra",
    servicioFormulario: "Villas de lujo",
  },
  {
    id: "eventos",
    etiqueta: "Eventos",
    titular: "Material con fecha y hora de montaje",
    vinetas: [
      "Estructuras, equipos y material",
      "Hora de entrega acordada contigo",
      "Salida con margen antes del montaje",
    ],
    imagen: "/images/servicio-eventos.jpg",
    alt: "Operarios descargan cajas de transporte, truss e iluminación junto a una carpa de evento",
    servicioFormulario: "Eventos",
  },
];

export const tambienTransportamos = {
  titulo: "También transportamos",
  items: [
    {
      titulo: "Maquinaria",
      texto: "Equipos que caben en la furgoneta, con entrega acordada.",
      servicioFormulario: "Maquinaria",
      imagen: "/images/servicio-maquinaria.jpg",
      alt: "Operarios suben una máquina sobre palé por la rampa de una furgoneta",
    },
    {
      titulo: "Cocinas / fabricantes",
      texto: "Envíos periódicos de muebles y cocinas a la península.",
      servicioFormulario: "Cocinas (fabricantes)",
      imagen: "/images/servicio-cocinas.jpg",
      alt: "Operarios cargan módulos de cocina embalados en una furgoneta",
    },
    {
      titulo: "Servicios sociales",
      texto: "Traslado de objetos de un lugar a otro para empresas privadas contratadas por ayuntamientos.",
      servicioFormulario: "Servicios sociales",
      imagen: "/images/servicio-sociales.jpg",
      alt: "Operarios cargan cajas y una silla protegida en una furgoneta en una calle de Palma",
    },
    {
      titulo: "Material médico",
      texto: "Camillas, maquinaria especial y otro material sanitario, con entrega exclusiva.",
      servicioFormulario: "Material médico",
      imagen: "/images/servicio-medico.jpg",
      alt: "Operarios llevan una camilla nueva protegida hacia una furgoneta en la entrada de una clínica",
    },
  ],
};

export const modalidades = {
  titulo: "Modalidades",
  items: [
    {
      titulo: "Express exclusivo",
      texto: "Tu carga sale sola, en la furgoneta reservada para ti.",
    },
    {
      titulo: "Puerta a puerta",
      texto: "Envíos puntuales o recurrentes, de la dirección de recogida a la de entrega.",
    },
    {
      titulo: "Mudanza express a pie de calle",
      texto:
        "Un solo cliente. Si hay que subir pisos o desmontar, el elevador y otros trabajos van aparte y por escrito.",
    },
  ],
};
