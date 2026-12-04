import dynamic from "next/dynamic";
import Hero from "@/components/hero";
import IntroSection from "@/components/intro-section";
import ProductsSection from "@/components/products-section";
import FooterSection from "@/components/footer-section";

// Below-the-fold interactive sections are code-split; they are still server-rendered so crawlers receive full HTML.
const ProjectsSection = dynamic(() => import("@/components/projects-section"));
const ExpertiseSection = dynamic(() => import("@/components/expertise-section"));
const ExperienceSection = dynamic(() => import("@/components/experience-section"));
const WordSection = dynamic(() => import("@/components/word-section"));
const ApproachSection = dynamic(() => import("@/components/approach-section"));
const ContactSection = dynamic(() => import("@/components/contact-section"));

export default function Home() {
  return (
    <main id="main" className="min-h-screen w-full bg-white">
      <Hero />
      <IntroSection />
      <ProductsSection />
      <ProjectsSection />
      <ExpertiseSection />
      <ExperienceSection />
      <WordSection />
      <ApproachSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
