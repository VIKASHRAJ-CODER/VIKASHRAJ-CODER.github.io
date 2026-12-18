import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { interests, profile } from '../data/portfolio.js';
import EngineeringCanvas from './EngineeringCanvas.jsx';

const ThreeProcessor = lazy(() => import('./ThreeProcessor.jsx'));

function OrbitScene() {
  const sceneRef = useRef(null);

  function handlePointerMove(event) {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    sceneRef.current?.style.setProperty('--tilt-x', `${-y * 9}deg`);
    sceneRef.current?.style.setProperty('--tilt-y', `${x * 9}deg`);
  }

  function resetTilt() {
    sceneRef.current?.style.setProperty('--tilt-x', '0deg');
    sceneRef.current?.style.setProperty('--tilt-y', '0deg');
  }

  return (
    <div
      className="hero-art"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-hidden="true"
    >
      <div className="scene-grid" />
      <div className="scene-glow" />
      <EngineeringCanvas />
      <div className="orbit-scene" ref={sceneRef}>
        <svg className="circuit-traces" viewBox="0 0 420 420">
          <path d="M210 50v68m0 184v68M50 210h68m184 0h68M99 99l48 48m126 126 48 48m0-222-48 48m-126 126-48 48" />
          <path d="M210 76v25m0 218v25M76 210h25m218 0h25M119 119l18 18m146 146 18 18m0-182-18 18m-146 146-18 18" />
          <circle cx="210" cy="50" r="4" />
          <circle cx="370" cy="210" r="4" />
          <circle cx="210" cy="370" r="4" />
          <circle cx="50" cy="210" r="4" />
        </svg>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="scene-satellite satellite-one" />
        <div className="scene-satellite satellite-two" />
        <Suspense fallback={<div className="three-chip"><span className="scene-core-fallback">VR</span></div>}>
          <ThreeProcessor />
        </Suspense>
        <div className="scene-caption mono">ECE <span>→</span> SOFTWARE</div>
      </div>
      <span className="scene-coordinate mono">ENGINEERING / 01</span>
    </div>
  );
}

function MagneticLink({ href, children, className }) {
  const reduceMotion = useReducedMotion();

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    event.currentTarget.style.setProperty('--mag-x', `${x * 0.08}px`);
    event.currentTarget.style.setProperty('--mag-y', `${y * 0.08}px`);
  }

  return (
    <a
      className={className}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--mag-x', '0px');
        event.currentTarget.style.setProperty('--mag-y', '0px');
      }}
    >
      {children}
    </a>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setInterestIndex((index) => (index + 1) % interests.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-layout page-shell">
        <div className="hero-copy">
          <motion.div
            className="availability mono"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="availability-dot" />
            {profile.availability}
          </motion.div>

          <motion.p
            className="hero-overline mono"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            {profile.role}
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>VIKASH</span>
            <span className="hero-title-last">RAJ<span className="hero-period">.</span></span>
          </motion.h1>

          <motion.div
            className="interest-line"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
          >
            <span className="mono">I’M INTO</span>
            <span className="interest-word">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={interests[interestIndex]}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  {interests[interestIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            className="hero-intro"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
          >
            <MagneticLink className="button-primary" href="#work">
              Explore my work <ArrowDown size={16} aria-hidden="true" />
            </MagneticLink>
            <a className="button-text" href="#contact">
              Contact me <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrbitScene />
        </motion.div>
      </div>

      <a className="scroll-cue mono" href="#about" aria-label="Scroll to about section">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </a>
      <span className="hero-index mono" aria-hidden="true">01 / 06</span>
    </section>
  );
}
