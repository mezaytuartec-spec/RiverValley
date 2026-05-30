import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";

import { useReveal } from "@/hooks/use-reveal";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { About } from "@/components/landing/About";
import { Specialties } from "@/components/landing/Specialties";
import { MenuSection } from "@/components/landing/Menu";
import { DailyMenu } from "@/components/landing/DailyMenu";
import { Gallery } from "@/components/landing/Gallery";
import { Testimonials } from "@/components/landing/Testimonials";
import { Reservation } from "@/components/landing/Reservation";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

const TITLE = "Restaurante River Valley | Cocina Española y Raciones en Valladolid";
const DESC =
  "Disfruta de raciones abundantes, pinchos, menú del día y cocina española tradicional en Restaurante River Valley. Ubicado en el centro de Valladolid.";

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Restaurante River Valley",
  image: "/og.jpg",
  servesCuisine: ["Española", "Tapas", "Tradicional"],
  priceRange: "€€",
  telephone: "+34983349687",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C. de Panaderos, 35",
    postalCode: "47004",
    addressLocality: "Valladolid",
    addressCountry: "ES",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "700",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "24:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "08:30", closes: "24:00" },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "restaurante valladolid, raciones valladolid, pinchos valladolid, menú del día valladolid, comida española valladolid, restaurante centro valladolid, huevos rotos valladolid, calamares valladolid" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "restaurant" },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(JSONLD),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <>
      <Nav />
      <Hero />
      <Benefits />
      <About />
      <Specialties />
      <MenuSection />
      <DailyMenu />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
      <Toaster position="top-center" richColors />
    </>
  );
}
