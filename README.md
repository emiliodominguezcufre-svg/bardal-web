# Web de Bardal Transportes

Web de una sola página (con anclas) y páginas legales para **Bardal Transportes**: transporte express en exclusiva entre Palma de Mallorca y la península.

Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Correo con Resend. Despliegue en Vercel.

## Arrancar en local

Requisitos: Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local   # y rellena las variables
npm run dev                  # http://localhost:3000
```

Otros comandos: `npm run build` (compilación de producción), `npm start` (sirve la compilación), `npm run lint`, `npx tsc --noEmit` (tipos).

## Variables de entorno

Están documentadas en `.env.example`:

| Variable | Para qué sirve |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública (sitemap, Open Graph, datos estructurados) |
| `RESEND_API_KEY` | Clave de Resend |
| `MAIL_FROM` | Remitente verificado en Resend |
| `MAIL_TO` | Correo(s) de la empresa que reciben las solicitudes (separados por comas) |
| `SEND_ACK_EMAIL` | `true` para enviar acuse automático al cliente (por defecto `false`) |
| `SHEETS_WEBHOOK_URL` | Webhook de Google Sheets (opcional) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile (opcional) |

Sin `RESEND_API_KEY`, `MAIL_FROM` y `MAIL_TO`, el formulario muestra un aviso y remite a WhatsApp.

## Cambiar textos

Todo el texto está en `src/content/`, separado de los componentes:

- `site.ts`: datos de empresa (los `[CONFIRMAR]`), SEO, menú, portada, ventajas, embalaje, pasos y envíos recurrentes.
- `servicios.ts`: carrusel de servicios premium, "También transportamos" y modalidades.
- `furgonetas.ts`: las tres furgonetas y sus datos.
- `formulario.ts`: opciones del formulario, mensajes y frases del borrador de respuesta.

El borrador de respuesta que llega en el correo interno se monta en `src/lib/email.ts`.

## Logos, foto y vídeo

- **Logos**: la insignia circular está en `public/brand/badge.png` (también genera el icono de la pestaña y la imagen para redes). Para cambiarla, sustituye ese archivo (PNG cuadrado con fondo transparente, 512 px).
- **Foto de portada**: guarda la foto de la Serra de Tramuntana como `public/images/hero-tramuntana.jpg` (1920 px de ancho como máximo) y pon `portada.imagen.disponible = true`. Next.js genera AVIF/WebP automáticamente. El crédito aparece en el pie. Candidata: [Markus Voetter en Unsplash](https://unsplash.com/photos/silhouette-photo-of-mountain-f6FdIjVW5ow) (comprueba la licencia antes de usarla).
- **Vídeo de portada**: guarda `public/video/hero.mp4` (corto, silenciado, comprimido) y pon `portada.video.disponible = true`. Usa la foto como póster y respeta "reducir movimiento".
- **Fotos de servicios, furgonetas y embalaje**: están en `public/images/` (`servicio-*.jpg`, `furgoneta-*.jpg`, `embalaje.jpg`). **Son imágenes de referencia generadas con IA**, no fotos de la flota. Para usar fotos propias, sustituye el archivo con el mismo nombre (JPG horizontal, unos 1600–1920 px de ancho) y revisa el texto `alt` en `src/content/`.
- **Logo en las furgonetas**: la insignia redonda se superpone en la esquina de cada foto de `#furgonetas` (usa `public/brand/badge.png`).

## Configurar Resend

1. Crea una cuenta en [resend.com](https://resend.com) y añade tu dominio (registros DNS que te indica).
2. Crea una API key y ponla en `RESEND_API_KEY`.
3. `MAIL_FROM` debe usar el dominio verificado, por ejemplo `Bardal Transportes <web@tu-dominio.es>`.
4. `MAIL_TO` es el buzón de la empresa. Cada solicitud llega con `Reply-To` del cliente, así que basta con "Responder".

## Configurar Google Sheets (opcional)

1. Crea una hoja de cálculo.
2. En **Extensiones → Apps Script** pega el código de `docs/google-sheets-apps-script.js`.
3. **Implementar → Nueva implementación → Aplicación web**, ejecutar como "yo", acceso "cualquier usuario".
4. Copia la URL `/exec` en `SHEETS_WEBHOOK_URL`. Cada solicitud añadirá una fila.

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repositorio (detecta Next.js solo).
3. En **Settings → Environment Variables** añade las variables de `.env.example`.
4. En **Settings → Domains** añade tu dominio y configura los DNS que indica Vercel.
5. Pon `NEXT_PUBLIC_SITE_URL` con el dominio definitivo y vuelve a desplegar.

## Antispam

Campo trampa (honeypot), límite de 5 envíos cada 10 minutos por IP (en memoria, por instancia) y Cloudflare Turnstile opcional.

## Pendiente de confirmar

Ver `AGENTS.md`.
