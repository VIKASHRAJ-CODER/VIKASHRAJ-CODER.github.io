import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import CustomCursor from './components/CustomCursor.jsx';
import Hero from './components/Hero.jsx';
import MotionSystems from './components/MotionSystems.jsx';
import SiteNav from './components/SiteNav.jsx';
import { About, Contact, Experience, Projects, Skills } from './components/PortfolioSections.jsx';
import { profile } from './data/portfolio.js';

export default function App() {
  const reduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page-progress" aria-hidden="true" />
      <MotionSystems />
      <SiteNav />
      <main id="main" className="min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="page-shell footer-content">
          <a className="footer-wordmark" href="#home">VR<span>.</span></a>
          <p className="mono">© {year} {profile.name.toUpperCase()} — MADE WITH INTENTION.</p>
          <a className="back-to-top mono" href="#home">BACK TO TOP <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
      {!reduceMotion && <CustomCursor />}
    </>
  );
}
