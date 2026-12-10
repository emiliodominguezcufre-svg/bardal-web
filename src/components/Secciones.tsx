import { embalaje, pasos, recurrentes } from "@/content/site";
import { mensajesWhatsapp, whatsappUrl } from "@/lib/whatsapp";
import Image from "next/image";
import { RecurrentesBoton } from "./RecurrentesBoton";
import { WhatsappIcon } from "./Icons";

export function Embalaje() {
  return (
    <section id="embalaje" aria-labelledby="embalaje-titulo" className="bg-white py-20 sm:py-24">
      <div className="contenedor grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={embalaje.imagen} alt={embalaje.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 id="embalaje-titulo" className="text-3xl font-bold tracking-tight sm:text-4xl">
            {embalaje.titulo}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-secundario">{embalaje.texto}</p>
        </div>
      </div>
    </section>
  );
}

export function ComoReservar() {
  return (
    <section id="como-reservar" aria-labelledby="reservar-titulo" className="bg-suave py-20 sm:py-24">
      <div className="contenedor">
        <h2 id="reservar-titulo" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Cómo reservar
        </h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="rounded-2xl border border-linea bg-white p-6">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-verde-oscuro text-base font-bold text-menta"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">
                <span className="sr-only">Paso {i + 1}: </span>
                {p.titulo}
              </h3>
              <p className="mt-2 text-base text-secundario">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Recurrentes() {
  return (
    <section aria-labelledby="recurrentes-titulo" className="bg-white py-16">
      <div className="contenedor">
        <div className="grid gap-8 rounded-3xl bg-verde-oscuro p-8 text-white sm:p-12 md:grid-cols-[1.5fr_1fr] md:items-center">
          <div>
            <h2 id="recurrentes-titulo" className="text-3xl font-bold tracking-tight">
              {recurrentes.titulo}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">{recurrentes.texto}</p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <RecurrentesBoton texto={recurrentes.boton} />
            <a
              href={whatsappUrl(mensajesWhatsapp.recurrentes)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-borde-claro"
            >
              <WhatsappIcon />
              Por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
