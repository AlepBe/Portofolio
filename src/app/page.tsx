import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import TechnicalSkills from "@/components/TechnicalSkills";
import DevelopmentFocus from "@/components/DevelopmentFocus";
import EducationJourney from "@/components/EducationJourney";
import ExperienceSection from "@/components/ExperienceSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import DevelopmentApproach from "@/components/DevelopmentApproach";
import ContactCTA from "@/components/ContactCTA";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#080D18] text-[#F4F7FC]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <AboutMe />
        <TechnicalSkills />
        <DevelopmentFocus />
        <EducationJourney />
        <ExperienceSection />
        <FeaturedProjects />
        <DevelopmentApproach />
        <ContactCTA />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
