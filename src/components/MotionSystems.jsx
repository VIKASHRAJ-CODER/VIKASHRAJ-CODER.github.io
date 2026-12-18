import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystems() {
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => setReduceMotion(event.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return undefined;

    const progressBar = document.querySelector('.page-progress');
    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.09, wheelMultiplier: 0.85 });
    const syncScrollTrigger = () => ScrollTrigger.update();
    const ticker = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', syncScrollTrigger);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (trigger) => {
        if (progressBar) gsap.set(progressBar, { scaleX: trigger.progress });
      },
    });

    const parallax = gsap.to('.orbit-scene', {
      '--scroll-y': '38px',
      '--scroll-rotate': '7deg',
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.7,
      },
    });

    ScrollTrigger.refresh();

    return () => {
      parallax.scrollTrigger?.kill();
      parallax.kill();
      progressTrigger.kill();
      gsap.ticker.remove(ticker);
      lenis.off('scroll', syncScrollTrigger);
      lenis.destroy();
      if (progressBar) gsap.set(progressBar, { scaleX: 0 });
    };
  }, [reduceMotion]);

  return null;
}
