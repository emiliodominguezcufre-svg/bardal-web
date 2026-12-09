import { empresa, portada } from "@/content/site";
import { mensajesWhatsapp, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer() {
  const anio = 2026;
  return (
    <footer className="bg-fondo-oscuro text-white/80">
      <div className="contenedor grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo tamano={112} />
          <p className="mt-4 max-w-xs text-base">{empresa.lema}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Contacto</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li>{empresa.ciudad}</li>
            <li>
              WhatsApp:{" "}
              <a
                href={whatsappUrl(mensajesWhatsapp.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-menta underline-offset-4 hover:underline"
              >
                {empresa.whatsapp.visible}
              </a>
            </li>
            <li>Correo: {empresa.email}</li>
            <li>Horario: {empresa.horario}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Legal</h2>
          <ul className="mt-4 space-y-1 text-base">
            <li>
              <a href="/aviso-legal" className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                Aviso legal
              </a>
            </li>
            <li>
              <a href="/privacidad" className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                Política de privacidad
              </a>
            </li>
            <li>
              <a href="/cookies" className="inline-flex min-h-10 items-center hover:text-white hover:underline">
                Política de cookies
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="contenedor flex flex-col gap-2 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {anio} {empresa.nombre}
          </p>
          {portada.imagen.disponible && (
            <p>
              <a href={portada.imagen.creditoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {portada.imagen.credito}
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
