import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Ventajas } from "@/components/Ventajas";
import { Servicios } from "@/components/Servicios";
import { Furgonetas } from "@/components/Furgonetas";
import { ComoReservar, Embalaje, Recurrentes } from "@/components/Secciones";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { formularioTextos } from "@/content/formulario";
import { empresa, seo, siteUrl } from "@/content/site";
import { serviciosPremium, tambienTransportamos } from "@/content/servicios";

// Datos estructurados solo con datos reales (sin correo, NIF ni dirección hasta confirmarlos).
function jsonLd() {
  const org = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organizacion`,
    name: empresa.nombre,
    url: siteUrl,
    slogan: empresa.lema,
    description: seo.description,
    telephone: `+${empresa.whatsapp.internacional}`,
    areaServed: ["Mallorca", "España peninsular"],
    address: { "@type": "PostalAddress", addressLocality: "Palma", addressRegion: "Illes Balears", addressCountry: "ES" },
  };
  const servicios = [
    ...serviciosPremium.map((s) => ({ nombre: s.etiqueta, desc: s.titular })),
    ...tambienTransportamos.items.map((s) => ({ nombre: s.titulo, desc: s.texto })),
  ].map((s) => ({
    "@type": "Service",
    name: `Transporte express en exclusiva: ${s.nombre}`,
    description: s.desc,
    serviceType: "Transporte express de mercancías",
    provider: { "@id": `${siteUrl}/#organizacion` },
    areaServed: ["Mallorca", "España peninsular"],
  }));
  return { "@context": "https://schema.org", "@graph": [org, ...servicios] };
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="contenido" className="flex-1">
        <Hero />
        <Ventajas />
        <Servicios />
        <Furgonetas />
        <Embalaje />
        <ComoReservar />
        <Recurrentes />
        <section id="presupuesto" aria-labelledby="form-titulo" className="bg-suave py-20 sm:py-24">
          <div className="contenedor max-w-3xl">
            <h2 id="form-titulo" className="text-3xl font-bold tracking-tight sm:text-4xl">
              {formularioTextos.titulo}
            </h2>
            <p className="mt-3 mb-8 text-lg text-secundario">{formularioTextos.subtitulo}</p>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
