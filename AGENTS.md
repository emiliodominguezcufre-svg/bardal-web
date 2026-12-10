<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Bardal Transportes: contexto del proyecto

**Negocio**: transporte express en exclusiva entre Palma de Mallorca y la península, en los dos sentidos. Cada transporte es para un solo cliente; nunca grupaje. Lema: "No vendemos kilómetros. Vendemos tranquilidad y gestión." Objetivo: clientes recurrentes; la web convierte en solicitud de presupuesto o WhatsApp (610 834 704).

**Servicios**: premium (Yates, Villas de lujo, Eventos) y secundarios (Maquinaria, Cocinas/fabricantes, Servicios sociales, Material médico). Modalidades: Express exclusivo, Puerta a puerta, Mudanza express a pie de calle. Embalaje profesional. Sin tarifas publicadas: extras aparte y por escrito.

**Paleta (solo estos colores)**: `#0E2A30` verde oscuro, `#0A1D22` fondo oscuro, `#2F7A72` marca, `#5CD0B6` menta, `#EAF3F1` fondo suave, `#D3DEDD` línea, `#2E4A50` texto secundario. Tipografía Instrument Sans (400/600/700).

**Reglas**
- No inventar nada: cifras, reseñas, clientes, años, certificaciones, seguros. Lo que falte va como `[CONFIRMAR]`.
- No ofrecer grupaje, no mencionar motos ni bicicletas, no prometer salidas "diarias".
- Cargas de furgonetas: "Carga máxima: 3.000 kg" y "Carga máxima: 3.500 kg" (peso máximo transportable). No presentarlas como MMA ni decir si son propias o alquiladas. De la de 3.500 kg decir solo "acceso trasero".
- Textos en `src/content/`, no en los componentes.

**Pendiente `[CONFIRMAR]`**
- Email de empresa, razón social, NIF, dirección y horario.
- Citroën Jumper L2H2: medidas útiles y carga máxima.
- Furgoneta 3.000 kg con rampa: medidas y modelo.
- Furgoneta 3.500 kg: sistema de carga trasero, medidas y modelo.
- Logo horizontal `mark.png` (la insignia circular ya está en `public/brand/badge.png`).
- Foto de portada (no se pudo descargar; hay un fondo de marca provisional).
- Fotos reales de servicios, furgonetas y embalaje: las actuales son imágenes generadas con IA como referencia; sustituir por fotos propias de la flota (mismos nombres de archivo).
- Dominio definitivo (`NEXT_PUBLIC_SITE_URL`).
- Revisión de las páginas legales por la gestoría o un asesor.
