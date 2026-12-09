"use client";

import { useEffect, useState } from "react";
import { empresa, nav } from "@/content/site";
import { mensajesWhatsapp, whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { MenuIcon, WhatsappIcon } from "./Icons";

export function Header({ inicio = "" }: { inicio?: string }) {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-verde-oscuro/95 backdrop-blur">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-verde-oscuro"
      >
        Saltar al contenido
      </a>
      <div className="contenedor flex h-20 items-center justify-between gap-4">
        <a href={`${inicio}#inicio`} className="rounded-lg">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={`${inicio}${item.href}`}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-[15px] font-semibold text-white/85 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl(mensajesWhatsapp.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-menta px-4 py-2 text-[15px]"
          >
            <WhatsappIcon />
            <span className="sr-only">WhatsApp </span>
            <span className="hidden sm:inline">{empresa.whatsapp.visible}</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white md:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            <MenuIcon open={abierto} />
          </button>
        </div>
      </div>

      <nav id="menu-movil" aria-label="Principal móvil" hidden={!abierto} className="border-t border-white/10 md:hidden">
        <ul className="contenedor flex flex-col py-2">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={`${inicio}${item.href}`}
                onClick={() => setAbierto(false)}
                className="block rounded-lg px-2 py-3 text-base font-semibold text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
