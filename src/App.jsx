import { useCallback, useState } from 'react';
import Nav from './components/layout/Nav.jsx';
import Hero from './components/Hero.jsx';
import Bench from './components/Bench.jsx';
import Research from './components/Research.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Credentials from './components/Credentials.jsx';
import Contact from './components/Contact.jsx';
import CvModal from './components/CvModal.jsx';

export default function App() {
  const [tool, setTool] = useState('oee');
  const [cvOpen, setCvOpen] = useState(false);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);

  // Used by Experience and Projects: switch the bench to a tool, scroll up to it, and focus its tab.
  const openTool = useCallback((id) => {
    setTool(id);
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('bench')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      document.getElementById(`tab-${id}`)?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div className="stars relative min-h-screen overflow-x-hidden bg-space">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <a href="#bench" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">Skip to the tools</a>
      <Nav onOpenCv={openCv} />
      <main id="top" className="relative">
        <Hero onOpenCv={openCv} />
        <Bench active={tool} onSelect={setTool} />
        <Research />
        <Experience onOpenTool={openTool} />
        <Projects onOpenTool={openTool} />
        <Credentials />
        <Contact onOpenCv={openCv} />
      </main>
      <CvModal open={cvOpen} onClose={closeCv} />
    </div>
  );
}
