import { ventajas } from "@/content/site";
import { CheckIcon } from "./Icons";

export function Ventajas() {
  return (
    <section aria-label="Ventajas" className="bg-menta">
      <ul className="contenedor grid grid-cols-1 gap-x-6 gap-y-3 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {ventajas.map((v) => (
          <li key={v} className="flex items-center gap-2.5 text-base font-semibold text-verde-oscuro">
            <CheckIcon className="h-5 w-5 shrink-0" />
            {v}
          </li>
        ))}
      </ul>
    </section>
  );
}
