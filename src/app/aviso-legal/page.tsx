import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { empresa, siteUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  alternates: { canonical: "/aviso-legal" },
};

// Texto base. Debe revisarlo la gestoría o un asesor antes de publicar.
export default function AvisoLegal() {
  return (
    <LegalLayout titulo="Aviso legal">
      <h2>Datos del titular</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico
        (LSSI-CE), se informa de los datos del titular de este sitio web:
      </p>
      <ul>
        <li>Titular: {empresa.razonSocial}</li>
        <li>Nombre comercial: {empresa.nombre}</li>
        <li>NIF: {empresa.nif}</li>
        <li>Domicilio: {empresa.direccion}</li>
        <li>Correo electrónico: {empresa.email}</li>
        <li>Teléfono / WhatsApp: {empresa.whatsapp.visible}</li>
        <li>Sitio web: {siteUrl}</li>
      </ul>

      <h2>Objeto</h2>
      <p>
        Este sitio web informa sobre los servicios de transporte de {empresa.nombre} y permite solicitar un presupuesto.
        El uso del sitio atribuye la condición de usuario e implica la aceptación de este aviso legal.
      </p>

      <h2>Condiciones de uso</h2>
      <p>
        El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o
        contrarias a la buena fe. La información de la web es orientativa: las condiciones de cada servicio se fijan en el
        presupuesto por escrito.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, el diseño y los logotipos de este sitio son propiedad de su titular o se usan con licencia. No se
        permite su reproducción sin autorización. Las fotografías de terceros se utilizan conforme a su licencia y con el
        crédito correspondiente.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        El titular no se hace responsable de los daños derivados de interrupciones del servicio, errores técnicos o del uso
        indebido de la web. Los enlaces a sitios de terceros se ofrecen a título informativo.
      </p>

      <h2>Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española.</p>
    </LegalLayout>
  );
}
