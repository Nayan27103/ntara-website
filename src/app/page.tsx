import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleBackground } from "@/components/effects/ParticleBackground";
import { GradientOrbs } from "@/components/effects/GradientOrbs";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Technologies } from "@/components/sections/Technologies";
import { Portfolio } from "@/components/sections/Portfolio";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { Team } from "@/components/sections/Team";
import { Pricing } from "@/components/sections/Pricing";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main className="relative">
      <ParticleBackground />
      <GradientOrbs />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Technologies />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
      <Process />
      <Team />
      <Pricing />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
