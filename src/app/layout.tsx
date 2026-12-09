import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { empresa, seo, siteUrl } from "@/content/site";
import "./globals.css";

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s · ${empresa.nombre}`,
  },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: empresa.nombre,
    title: seo.title,
    description: seo.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

export const viewport: Viewport = {
  themeColor: "#0E2A30",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={instrument.variable}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
