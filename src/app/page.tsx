import { Hero } from "@/components/sections/Hero";
import { ProjectsList } from "@/components/sections/ProjectsList";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsList />
      <Experience />
      <Education />
      <About />
      <Skills />
      <Certifications />
      <Contact />
    </>
  );
}
