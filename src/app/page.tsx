import { Hero } from "@/components/sections/hero";
import { CapabilityStrip } from "@/components/sections/capability-strip";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Solutions } from "@/components/sections/solutions";
import { Process } from "@/components/sections/process";
import { WhyChoose } from "@/components/sections/why-choose";
import { TechStack } from "@/components/sections/tech-stack";
import { Portfolio } from "@/components/sections/portfolio";
import { Innovation } from "@/components/sections/innovation";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <About />
      <Services />
      <Solutions />
      <Process />
      <WhyChoose />
      <TechStack />
      <Portfolio />
      <Innovation />
      <Testimonials />
      <CtaBanner />
      <Contact />
    </>
  );
}
