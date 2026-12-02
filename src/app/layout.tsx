import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Archivo } from "next/font/google";
import "./bootstrap.scss";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import MobileBookingBar from "@/components/MobileBookingBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BAND_DESCRIPTION, BAND_NAME, BAND_TAGLINE, INSTAGRAM_URL, OG_IMAGE, SITE_URL } from "@/data/band";
import { NAV_LINKS } from "@/data/nav";
import { BRAND_COLOR } from "@/lib/theme";

// Solo se usa .variable (la clase que define --font-heading / --font-body);
// next/font no exporta un tipo público para el objeto completo.
const anton: { variable: string } = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

// Archivo es variable: un solo archivo trae todos los pesos y, con el eje
// wdth, también la versión condensada (font-stretch: 62%) de títulos y etiquetas.
const archivo: { variable: string } = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-body",
});

export const viewport: Viewport = {
  themeColor: BRAND_COLOR,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: BAND_NAME,
    template: `%s — ${BAND_NAME}`,
  },
  description: `${BAND_NAME} — banda tributo a LINKIN PARK de Tucumán, Argentina. Contrataciones para eventos y shows en vivo.`,
  keywords: [
    "LINKIN ZERØ",
    "tributo LINKIN PARK",
    "banda cover LINKIN PARK Argentina",
    "contratar tributo LINKIN PARK",
    "LINKIN PARK Tucumán",
    "banda tributo nu metal",
    "show en vivo contratación",
  ],
  openGraph: {
    title: BAND_NAME,
    description: BAND_TAGLINE,
    url: SITE_URL,
    siteName: BAND_NAME,
    locale: "es_AR",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: BAND_NAME,
    description: BAND_TAGLINE,
    images: [OG_IMAGE.url],
  },
};

const MUSIC_GROUP_JSON_LD: object = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: BAND_NAME,
  description: BAND_DESCRIPTION,
  genre: "Nu Metal",
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  sameAs: [INSTAGRAM_URL],
  foundingLocation: {
    "@type": "Place",
    name: "Tucumán, Argentina",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactNode {
  return (
    <html lang="es" data-bs-theme="dark" className={`${anton.variable} ${archivo.variable}`}>
      {/* Extensiones del navegador (ColorZilla, Grammarly…) le agregan atributos al
          <body> antes de que React hidrate. suppressHydrationWarning ignora solo
          los atributos de este elemento, no su contenido. */}
      <body className="d-flex flex-column min-vh-100" suppressHydrationWarning>
        <JsonLd data={MUSIC_GROUP_JSON_LD} />
        <SiteHeader links={NAV_LINKS} />
        {children}
        <SiteFooter />
        <MobileBookingBar />
        <BackToTop />
      </body>
    </html>
  );
}
