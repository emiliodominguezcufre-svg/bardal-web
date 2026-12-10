import Image from "next/image";
import { logo } from "@/content/site";
import { furgonetas, furgonetasIntro } from "@/content/furgonetas";
import { IlustracionFurgoneta } from "./Ilustraciones";
import { PedirPresupuestoLink } from "./PedirPresupuestoLink";

export function Furgonetas() {
  return (
    <section id="furgonetas" aria-labelledby="furgonetas-titulo" className="bg-suave py-20 sm:py-24">
      <div className="contenedor">
        <div className="max-w-2xl">
          <h2 id="furgonetas-titulo" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {furgonetasIntro.titulo}
          </h2>
          <p className="mt-3 text-lg text-secundario">{furgonetasIntro.subtitulo}</p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {furgonetas.map((f) => (
            <li key={f.id} className="flex flex-col overflow-hidden rounded-2xl border border-linea bg-white">
              <div className="relative aspect-[12/7] border-b border-linea">
                {f.foto ? (
                  <Image src={f.imagen} alt={f.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                ) : (
                  <IlustracionFurgoneta tipo={f.id} className="absolute inset-0 h-full w-full" />
                )}
                {logo.disponible && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-white p-0.5 shadow-lg ring-2 ring-white/70">
                    <Image src={logo.badge} alt="" width={64} height={64} className="h-14 w-14 rounded-full sm:h-16 sm:w-16" />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold">{f.nombre}</h3>
                <p className="mt-2 text-base text-secundario">{f.uso}</p>
                <dl className="mt-5 flex-1 space-y-3 border-t border-linea pt-5">
                  {f.datos.map((d) => (
                    <div key={d.etiqueta}>
                      <dt className="text-sm text-secundario">{d.etiqueta}</dt>
                      <dd className="text-base font-semibold">{d.valor}</dd>
                    </div>
                  ))}
                </dl>
                <PedirPresupuestoLink furgoneta={f.opcionFormulario} etiqueta={f.nombre} texto="Pedir con esta furgoneta" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
