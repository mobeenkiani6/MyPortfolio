import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Services from './components/Services';
import Experience from './components/Experience';
import About from './components/About';
import Contact from './components/Contact';
import { Spotlight } from './components/fx';

export default function App() {
  return (
    <div className="grain relative">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to work
      </a>
      <Spotlight />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <Experience />
        <About />
        <Contact />
      </main>
    </div>
  );
}
