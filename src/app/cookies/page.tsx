import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { empresa } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <LegalLayout titulo="Política de cookies">
      <p>
        Esta web no usa cookies de analítica, publicidad ni seguimiento. Por eso no te mostramos un banner de
        consentimiento.
      </p>

      <h2>Cookies técnicas</h2>
      <p>
        Solo podrían usarse cookies o almacenamiento técnico imprescindible para que la web funcione o para proteger el
        formulario frente al spam (por ejemplo, la verificación de Cloudflare Turnstile, si está activada). Estas cookies
        están exentas de consentimiento.
      </p>

      <h2>Enlaces a WhatsApp</h2>
      <p>
        Los botones de WhatsApp abren el servicio de WhatsApp (Meta). Al usarlo se aplican sus propias políticas de
        privacidad y cookies.
      </p>

      <h2>Cambios</h2>
      <p>
        Si en el futuro añadimos analítica u otras cookies no esenciales, actualizaremos esta política y pediremos tu
        consentimiento antes de activarlas. Para cualquier duda, escríbenos a {empresa.email}.
      </p>
    </LegalLayout>
  );
}
