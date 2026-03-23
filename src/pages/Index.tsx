import ParticleCanvas from "@/components/ParticleCanvas";
import MagneticCursor from "@/components/MagneticCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CredentialsSection from "@/components/CredentialsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <div className="relative min-h-screen overflow-x-hidden">
    <ParticleCanvas />
    <MagneticCursor />
    <Navbar />
    <HeroSection />
    <SkillsSection />
    <ExperienceSection />
    <ProjectsSection />
    <CredentialsSection />
    <ContactSection />
  </div>
);

export default Index;
