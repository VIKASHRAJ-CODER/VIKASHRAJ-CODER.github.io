import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ThreeProcessor() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => setReduceMotion(event.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
    if (!host || !canvas || !context) {
      setWebglReady(false);
      return undefined;
    }

    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 5.4);

    const assembly = new THREE.Group();
    const processor = new THREE.Group();
    scene.add(assembly);
    assembly.add(processor);
    scene.add(new THREE.AmbientLight(0xe9f3dc, 1.5));

    const keyLight = new THREE.DirectionalLight(0xf0ffd7, 3.2);
    keyLight.position.set(-2.8, 3.6, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xa6d455, 2.4, 8);
    rimLight.position.set(2.4, -1.5, 2.3);
    scene.add(rimLight);

    const boardMaterial = new THREE.MeshStandardMaterial({
      color: 0x293526,
      metalness: 0.72,
      roughness: 0.3,
    });
    const chipMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xb5e779,
      emissive: 0x273b16,
      emissiveIntensity: 0.45,
      metalness: 0.52,
      roughness: 0.22,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
    });
    const pinMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4e99c,
      metalness: 0.84,
      roughness: 0.23,
    });

    const board = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.72, 0.16), boardMaterial);
    board.position.z = -0.17;
    processor.add(board);

    const chip = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.38, 0.34), chipMaterial);
    chip.position.z = 0.08;
    processor.add(chip);

    const edgeGeometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.39, 1.39, 0.35));
    const edges = new THREE.LineSegments(
      edgeGeometry,
      new THREE.LineBasicMaterial({ color: 0xe5ffb4, transparent: true, opacity: 0.7 }),
    );
    edges.position.z = 0.08;
    processor.add(edges);

    const pinGeometry = new THREE.BoxGeometry(0.055, 0.12, 0.075);
    for (let index = 0; index < 9; index += 1) {
      const offset = -0.68 + index * 0.17;
      const pinPositions = [
        [offset, 0.78, -0.13],
        [offset, -0.78, -0.13],
        [0.78, offset, -0.13],
        [-0.78, offset, -0.13],
      ];
      pinPositions.forEach(([x, y, z]) => {
        const pin = new THREE.Mesh(pinGeometry, pinMaterial);
        pin.position.set(x, y, z);
        processor.add(pin);
      });
    }

    const orbitMaterial = new THREE.MeshBasicMaterial({
      color: 0xc9f17a,
      transparent: true,
      opacity: 0.46,
    });
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.009, 5, 96), orbitMaterial);
    orbit.rotation.set(0.9, 0.38, 0.18);
    assembly.add(orbit);

    const orbitBack = new THREE.Mesh(
      new THREE.TorusGeometry(1.57, 0.006, 4, 96),
      new THREE.MeshBasicMaterial({ color: 0x9cb1d5, transparent: true, opacity: 0.2 }),
    );
    orbitBack.rotation.set(0.3, 1.05, -0.2);
    assembly.add(orbitBack);

    let frame = 0;
    let lastFrame = 0;
    let inView = false;

    function renderFrame(time = 0) {
      if (!reduceMotion) {
        const elapsed = time * 0.001;
        processor.rotation.y = Math.sin(elapsed * 0.35) * 0.12;
        processor.rotation.x = Math.cos(elapsed * 0.28) * 0.08;
        assembly.rotation.y = Math.sin(elapsed * 0.18) * 0.1;
      }
      renderer.render(scene, camera);
      lastFrame = time;
    }

    function resize() {
      const bounds = host.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      renderer.setSize(bounds.width, bounds.height, false);
      camera.aspect = bounds.width / bounds.height;
      camera.updateProjectionMatrix();
      renderFrame();
    }

    function animate(time) {
      if (time - lastFrame >= 33) renderFrame(time);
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

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });

    sizeObserver.observe(host);
    visibilityObserver.observe(host);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', resize);
    setWebglReady(true);

    return () => {
      stop();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', resize);
      scene.traverse((object) => {
        if (!object.isMesh && !object.isLineSegments) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
      renderer.dispose();
    };
  }, [reduceMotion]);

  return (
    <div className={`three-chip${webglReady ? ' is-webgl' : ''}`} ref={hostRef} data-renderer={webglReady ? 'webgl' : 'css'}>
      <canvas className="three-chip-canvas" ref={canvasRef} aria-hidden="true" />
      <span className="scene-core-label" aria-hidden="true">VR</span>
      <span className="scene-core-fallback" aria-hidden="true">VR</span>
    </div>
  );
}
