import Image from "next/image";
import { portada } from "@/content/site";
import { QuickQuote } from "./QuickQuote";
import { HeroVideo } from "./HeroVideo";

// Fondo provisional mientras no esté la foto de la Serra de Tramuntana:
// degradado de marca con una silueta de montaña dibujada (ilustración propia).
function FondoProvisional() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-[#123840] via-verde-oscuro to-fondo-oscuro" aria-hidden="true">
      <svg className="absolute inset-x-0 bottom-0 h-[55%] w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
        <path
          d="M0 260 L120 210 L210 235 L330 150 L430 200 L540 120 L650 190 L760 140 L880 215 L1000 160 L1110 220 L1230 170 L1340 210 L1440 185 L1440 400 L0 400 Z"
          fill="#2F7A72"
          opacity="0.35"
        />
        <path
          d="M0 310 L140 270 L260 300 L380 240 L500 285 L640 230 L760 280 L900 245 L1030 295 L1160 255 L1300 290 L1440 265 L1440 400 L0 400 Z"
          fill="#0A1D22"
          opacity="0.85"
        />
      </svg>
      <div className="absolute top-[18%] right-[12%] h-40 w-40 rounded-full bg-menta/15 blur-3xl" />
    </div>
  );
}

export function Hero() {
  const { imagen, video } = portada;
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-verde-oscuro pt-20">
      <div className="absolute inset-0 -z-10">
        {video.disponible ? (
          <HeroVideo src={video.src} poster={video.poster} />
        ) : imagen.disponible ? (
          <Image
            src={imagen.src}
            alt={imagen.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <FondoProvisional />
        )}
        {/* Degradado oscuro solo por la izquierda, para que el texto se lea */}
        <div className="absolute inset-0 bg-gradient-to-r from-fondo-oscuro/90 via-fondo-oscuro/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-fondo-oscuro/60 to-transparent lg:hidden" />
      </div>

      <div className="contenedor grid min-h-[calc(88svh-5rem)] items-center gap-10 py-14 lg:grid-cols-[1.35fr_1fr] lg:py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            {portada.titular}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{portada.subtitulo}</p>
        </div>
        <div className="w-full max-w-md lg:justify-self-end">
          <QuickQuote />
        </div>
      </div>
    </section>
  );
}
