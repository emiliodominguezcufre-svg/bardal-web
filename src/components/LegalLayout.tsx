import { Header } from "./Header";
import { Footer } from "./Footer";

export function LegalLayout({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <>
      <Header inicio="/" />
      <main id="contenido" className="flex-1 bg-white pt-20">
        <article className="contenedor max-w-3xl py-16 [&_a]:font-semibold [&_a]:text-marca [&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_li]:mt-1 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-secundario [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:text-secundario">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{titulo}</h1>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
