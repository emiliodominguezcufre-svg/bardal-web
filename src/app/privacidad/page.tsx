import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { empresa } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { canonical: "/privacidad" },
};

// Texto base. Debe revisarlo la gestoría o un asesor antes de publicar.
export default function Privacidad() {
  return (
    <LegalLayout titulo="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {empresa.razonSocial}</li>
        <li>NIF: {empresa.nif}</li>
        <li>Domicilio: {empresa.direccion}</li>
        <li>Correo de contacto: {empresa.email}</li>
      </ul>

      <h2>Qué datos tratamos</h2>
      <p>
        Los que nos facilitas en el formulario de presupuesto o por WhatsApp: nombre, empresa, correo electrónico,
        teléfono, origen y destino del transporte, fecha, tipo de carga y necesidades del servicio.
      </p>

      <h2>Para qué los usamos</h2>
      <ul>
        <li>Responder a tu solicitud y enviarte un presupuesto.</li>
        <li>Organizar y prestar el servicio de transporte si lo contratas.</li>
        <li>Mantener la relación comercial si eres cliente recurrente.</li>
      </ul>

      <h2>Base legal</h2>
      <p>
        Tu consentimiento al enviar el formulario y la aplicación de medidas precontractuales a petición tuya (artículo 6.1
        a y b del Reglamento General de Protección de Datos).
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <p>
        Mientras sean necesarios para atender tu solicitud y, si contratas el servicio, durante los plazos que exige la
        normativa fiscal y mercantil.
      </p>

      <h2>Con quién los compartimos</h2>
      <p>
        No cedemos tus datos a terceros salvo obligación legal. Usamos proveedores que tratan datos por nuestra cuenta: el
        servicio de envío de correo (Resend), el alojamiento de la web (Vercel) y, en su caso, Google (hojas de cálculo).
        Algunos pueden estar fuera del Espacio Económico Europeo, con las garantías que exige la normativa.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la
        portabilidad de tus datos escribiendo a {empresa.email}. Si consideras que no se han atendido, puedes reclamar ante
        la Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          www.aepd.es
        </a>
        ).
      </p>
    </LegalLayout>
  );
}
