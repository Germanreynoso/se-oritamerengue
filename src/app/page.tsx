import { Benefits } from "@/components/Benefits";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGallery } from "@/components/ProductGallery";
import { RogelArmado } from "@/components/RogelArmado";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { negocio, urlSitio } from "@/config/negocio";
import { mostrarTestimonios } from "@/data/testimonios";

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: negocio.nombre,
  slogan: negocio.eslogan,
  description: negocio.descripcion,
  telephone: `+${negocio.whatsapp.numero}`,
  url: urlSitio,
  image: `${urlSitio}/marca/logo.webp`,
  sameAs: Object.values(negocio.redes).filter(Boolean),
};

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }} />
      <a
        href="#productos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bordo focus:px-4 focus:py-3 focus:text-crema"
      >
        Ir a los productos
      </a>
      <Header />
      <main>
        <Hero />
        <ProductGallery />
        <RogelArmado />
        <Benefits />
        {mostrarTestimonios ? <Testimonials /> : null}
        <WhatsAppCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
