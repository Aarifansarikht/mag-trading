import { Accreditation } from "@/components/sections/Accreditation";
import CTA from "@/components/sections/CTA";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import ProductsGrid from "@/components/sections/ProductsGrid";
import ServicesGrid from "@/components/sections/ServicesGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <Process />
      <ProductsGrid />
      <ServicesGrid />
      <Accreditation />
      <Gallery />
      <CTA />
    </main>
  );
}
