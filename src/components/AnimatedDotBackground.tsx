import { useEffect, useRef } from 'react';

interface AnimatedDotBackgroundProps {
  isDark: boolean;
}

/**
 * Animated editorial dot matrix background.
 * Adapts smoothly to light (ivory/charcoal) and dark (deep charcoal/champagne ivory) themes.
 */
export function AnimatedDotBackground({ isDark }: AnimatedDotBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999 };

    const spacing = 32;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.0014;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const darkMode = isDarkRef.current;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const baseX = col * spacing;
          const baseY = row * spacing;

          const wave = Math.sin(col * 0.34 + t) * Math.cos(row * 0.3 + t * 0.9);
          const waveSecondary = Math.sin((col + row) * 0.22 - t * 0.7);
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const distSq = dx * dx + dy * dy;
          const maxInfluence = 165;
          const proximity =
            distSq < maxInfluence * maxInfluence
              ? 1 - Math.sqrt(distSq) / maxInfluence
              : 0;

          const offsetX = prefersReduced ? 0 : wave * 2.1;
          const offsetY = prefersReduced ? 0 : waveSecondary * 1.9;
          const radius =
            1.0 +
            (prefersReduced ? 0 : (wave + 1) * 0.32) +
            proximity * 1.45;
          const baseAlpha = darkMode ? 0.14 : 0.11;
          const alpha =
            baseAlpha +
            (prefersReduced ? 0 : (wave + 1) * 0.035) +
            proximity * 0.22;

          ctx.beginPath();
          ctx.arc(baseX + offsetX, baseY + offsetY, radius, 0, Math.PI * 2);
          ctx.fillStyle = darkMode
            ? `rgba(245, 241, 234, ${alpha.toFixed(3)})`
            : `rgba(28, 27, 25, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      window.cancelAnimationFrame(animationFrameId);
      drawFrame(0);
    };

    resize();
    drawFrame(0);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
