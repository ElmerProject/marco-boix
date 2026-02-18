import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TopLoader from "@/components/TopLoader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marco Boix — Profesionalizar y humanizar el mensaje",
  description:
    "Profesionaliza y humaniza tus mensajes de negocio con la metodología Crece, Consolida, Repite para construir relaciones auténticas y duraderas.",
  openGraph: {
    title: "Marco Boix — Profesionalizar y humanizar el mensaje",
    description:
      "Profesionaliza y humaniza tus mensajes de negocio con la metodología Crece, Consolida, Repite para construir relaciones auténticas y duraderas.",
    url: "https://marcobiox.com",
    siteName: "Marco Boix",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Marco Boix",
  description:
    "Profesionaliza y humaniza tus mensajes de negocio con la metodología Crece, Consolida, Repite.",
  url: "https://marcobiox.com",
  founder: {
    "@type": "Person",
    name: "Marco Boix",
    jobTitle: "Consultor de Networking y Comunicación",
    url: "https://marcobiox.com/sobre-mi",
  },
  sameAs: [
    "https://www.linkedin.com/in/marcoboix/",
    "https://x.com/marcoboix",
    "https://www.instagram.com/marcoboix/",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Valencia",
    addressCountry: "ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {/* Structured data - static JSON-LD, no user input, XSS risk is nil */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-1/2 focus:z-[100] focus:-translate-x-1/2 focus:rounded-full focus:bg-navy focus:px-6 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-coral"
        >
          Saltar al contenido
        </a>
        <TopLoader />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
