import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-40);
  const pointerY = useMotionValue(-40);
  const x = useSpring(pointerX, { stiffness: 420, damping: 32, mass: 0.35 });
  const y = useSpring(pointerY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches || reduceMotion) return undefined;

    document.body.dataset.customCursor = 'true';
    const move = (event) => {
      pointerX.set(event.clientX - 12);
      pointerY.set(event.clientY - 12);
    };
    window.addEventListener('pointermove', move, { passive: true });

    return () => {
      window.removeEventListener('pointermove', move);
      delete document.body.dataset.customCursor;
    };
  }, [pointerX, pointerY, reduceMotion]);

  if (reduceMotion) return null;

  return <motion.span className="custom-cursor" style={{ x, y }} aria-hidden="true" />;
}
