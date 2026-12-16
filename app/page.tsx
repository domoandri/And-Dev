import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import ProjectsOverview from '@/components/sections/projects-overview';
import Skills from '@/components/sections/skills';
import CurrentFocus from '@/components/sections/current-focus';
import Contact from '@/components/sections/contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ProjectsOverview />
      <Skills />
      <CurrentFocus />
      <Contact />
    </>
  );
}