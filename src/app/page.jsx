import Hero from "@/components/sections/Hero";
import SelectedWorkSection from "@/components/projects/SelectedWorkSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section
        id="projects"
        className="border-b border-border bg-background py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SelectedWorkSection />
        </div>
      </section>
      <AboutSection />
      <ContactSection />
    </>
  );
}
