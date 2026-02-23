import { AcademicOffer } from "@/components/home/AcademicOffer";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import Hero from "@/components/home/Hero";
import { NewsSection } from "@/components/home/NewsSection";


export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <BenefitsSection />
      <NewsSection />
      <AcademicOffer />
    </>
    
  );
}
