import { person } from './data/site.js';
import { useCallback, useEffect, useState } from 'react';
import { TOOLS } from './data/tools.js';
import Nav from './components/layout/Nav.jsx';
import Hero from './components/Hero.jsx';
import Bench from './components/Bench.jsx';
import Research from './components/Research.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Credentials from './components/Credentials.jsx';
import Contact from './components/Contact.jsx';
import CvModal from './components/CvModal.jsx';
import Loader from './components/Loader.jsx';

export default function App() {
  // ?tool=be in the URL opens that tool, so a single calculator can be shared as a link.
  const [tool, setToolState] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('tool');
    return TOOLS.some((t) => t.id === id) ? id : 'oee';
  });
  const setTool = useCallback((id) => {
    setToolState(id);
    const url = new URL(window.location.href);
    url.searchParams.set('tool', id);
    window.history.replaceState(null, '', url);
  }, []);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('tool')) document.getElementById('bench')?.scrollIntoView();
  }, []);
  const [cvOpen, setCvOpen] = useState(false);
  // Phones and browsers without a built-in PDF viewer can't show a PDF inside the page, so open it in a new tab there.
  const openCv = useCallback(() => {
    if (navigator.pdfViewerEnabled === false || window.innerWidth < 820) { window.open(person.cvPath, '_blank', 'noopener'); return; }
    setCvOpen(true);
  }, []);
  const closeCv = useCallback(() => setCvOpen(false), []);

  // Used by Experience and Projects: switch the bench to a tool, scroll up to it, and focus its tab.
  const openTool = useCallback((id) => {
    setTool(id);
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('bench')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      document.getElementById(`tab-${id}`)?.focus({ preventScroll: true });
    });
  }, [setTool]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="stars pointer-events-none fixed inset-0 -z-10 [transform:translateZ(0)]" aria-hidden="true" />
      <div className="blueprint pointer-events-none fixed inset-0 -z-10 [transform:translateZ(0)]" aria-hidden="true" />
      <a href="#bench" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">Skip to the tools</a>
      <Nav onOpenCv={openCv} />
      <main id="top" className="relative">
        <Hero onOpenCv={openCv} />
        <Bench active={tool} onSelect={setTool} />
        <Research />
        <Experience onOpenTool={openTool} />
        <Projects onOpenTool={openTool} />
        <Credentials />
        <Contact />
      </main>
      <CvModal open={cvOpen} onClose={closeCv} />
      <Loader />
    </div>
  );
}
