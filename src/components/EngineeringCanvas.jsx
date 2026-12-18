import { useEffect, useRef, useState } from 'react';

export default function EngineeringCanvas() {
  const canvasRef = useRef(null);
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
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return undefined;

    const nodes = Array.from({ length: 42 }, (_, index) => ({
      x: (index * 0.61803398875) % 1,
      y: (index * 0.75487766625) % 1,
      phase: index * 1.73,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastFrame = 0;
    let pointer = null;
    let inView = false;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const bounds = host.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(0);
    }

    function draw(time) {
      context.clearRect(0, 0, width, height);
      const points = nodes.map((node) => ({
        x: node.x * width + (reduceMotion ? 0 : Math.sin(time * 0.00032 + node.phase) * 3),
        y: node.y * height + (reduceMotion ? 0 : Math.cos(time * 0.00028 + node.phase) * 3),
      }));
      const reach = Math.min(width, height) * 0.28;

      context.lineWidth = 0.7;
      for (let first = 0; first < points.length; first += 1) {
        for (let second = first + 1; second < points.length; second += 1) {
          const dx = points[first].x - points[second].x;
          const dy = points[first].y - points[second].y;
          const distance = Math.hypot(dx, dy);
          if (distance > reach) continue;
          context.strokeStyle = `rgba(201, 241, 122, ${(1 - distance / reach) * 0.22})`;
          context.beginPath();
          context.moveTo(points[first].x, points[first].y);
          context.lineTo(points[second].x, points[second].y);
          context.stroke();
        }
      }

      if (pointer) {
        context.strokeStyle = 'rgba(147, 198, 232, 0.24)';
        for (const point of points) {
          if (Math.hypot(pointer.x - point.x, pointer.y - point.y) > 112) continue;
          context.beginPath();
          context.moveTo(pointer.x, pointer.y);
          context.lineTo(point.x, point.y);
          context.stroke();
        }
      }

      for (const point of points) {
        context.fillStyle = 'rgba(215, 241, 173, 0.68)';
        context.beginPath();
        context.arc(point.x, point.y, 1.3, 0, Math.PI * 2);
        context.fill();
      }
    }

    function animate(time) {
      if (time - lastFrame >= 33) {
        draw(time);
        lastFrame = time;
      }
      frame = window.requestAnimationFrame(animate);
    }

    function start() {
      if (!reduceMotion && inView && document.visibilityState === 'visible' && !frame) {
        frame = window.requestAnimationFrame(animate);
      }
    }

    function stop() {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }

    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') start();
      else stop();
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });

    function handlePointerMove(event) {
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    function clearPointer() {
      pointer = null;
    }

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    visibilityObserver.observe(host);
    host.addEventListener('pointermove', handlePointerMove, { passive: true });
    host.addEventListener('pointerleave', clearPointer);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', resize);
    start();

    return () => {
      stop();
      observer.disconnect();
      visibilityObserver.disconnect();
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('pointerleave', clearPointer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
    };
  }, [reduceMotion]);

  return <canvas className="engineering-canvas" ref={canvasRef} aria-hidden="true" />;
}
