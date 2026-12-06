import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import EngineeringExpertise from "@/components/sections/EngineeringExpertise";
import AboutSection from "@/components/sections/AboutSection";
import EducationTimeline from "@/components/sections/EducationTimeline";
import CodingActivity from "@/components/sections/CodingActivity";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <EngineeringExpertise />
      <AboutSection />
      <EducationTimeline />
      <CodingActivity />
      <ContactSection />
    </>
  );
}
