import Image from "next/image";
import { modalidades, serviciosIntro, tambienTransportamos } from "@/content/servicios";
import { ServiciosCarousel } from "./ServiciosCarousel";
import { PedirPresupuestoLink } from "./PedirPresupuestoLink";

export function Servicios() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-white py-20 sm:py-24">
      <div className="contenedor">
        <div className="max-w-2xl">
          <h2 id="servicios-titulo" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {serviciosIntro.titulo}
          </h2>
          <p className="mt-3 text-lg text-secundario">{serviciosIntro.subtitulo}</p>
        </div>

        <div className="mt-10">
          <ServiciosCarousel />
        </div>

        <h3 className="mt-20 text-2xl font-bold tracking-tight">{tambienTransportamos.titulo}</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tambienTransportamos.items.map((item) => (
            <li key={item.titulo} className="flex flex-col overflow-hidden rounded-2xl border border-linea bg-suave">
              <div className="relative aspect-[3/2]">
                <Image
                  src={item.imagen}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h4 className="text-lg font-bold">{item.titulo}</h4>
                <p className="mt-2 flex-1 text-base text-secundario">{item.texto}</p>
                <PedirPresupuestoLink servicio={item.servicioFormulario} etiqueta={item.titulo} />
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 text-2xl font-bold tracking-tight">{modalidades.titulo}</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {modalidades.items.map((m) => (
            <li key={m.titulo} className="rounded-2xl border border-linea p-6">
              <h4 className="text-base font-bold text-marca">{m.titulo}</h4>
              <p className="mt-2 text-base text-secundario">{m.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
