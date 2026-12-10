import { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ProtectedPortraitProps {
  src: string;
  alt: string;
  watermarkText?: string;
  className?: string;
}

/**
 * Renders a portrait onto an HTML5 Canvas with:
 * - No direct <img> tag in the DOM (prevents simple Save-Image-As / drag extraction)
 * - Subtle high-frequency pixel-level perturbation baked into the rendered canvas
 * - Faint diagonal attribution mesh baked into the pixels
 * - Context-menu, selection, and drag blocking
 *
 * Note: While this discourages casual scraping and naive automated extraction,
 * no website can prevent an AI model from reading a photo that remains visible
 * to human eyes (including photos taken from another device).
 */
export function ProtectedPortrait({
  src,
  alt,
  watermarkText = '© Eifa Mirza · Protected',
  className = '',
}: ProtectedPortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    const drawPortrait = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const loadedImg = imgRef.current;
      if (!container || !canvas || !loadedImg || loadedImg.naturalWidth === 0) return;

      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Compute object-cover crop with gentle upper-portrait bias (0.22)
      const srcW = loadedImg.naturalWidth;
      const srcH = loadedImg.naturalHeight;
      const srcRatio = srcW / srcH;
      const dstRatio = canvas.width / canvas.height;

      let sx = 0;
      let sy = 0;
      let sW = srcW;
      let sH = srcH;

      if (srcRatio > dstRatio) {
        sW = srcH * dstRatio;
        sx = (srcW - sW) * 0.5;
      } else {
        sH = srcW / dstRatio;
        sy = Math.max(0, (srcH - sH) * 0.18);
      }

      ctx.drawImage(loadedImg, sx, sy, sW, sH, 0, 0, canvas.width, canvas.height);

      // Apply subtle high-frequency pixel perturbation across RGB channels
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const w = canvas.width;

        for (let i = 0; i < data.length; i += 4) {
          const px = (i >> 2) % w;
          const py = ((i >> 2) / w) | 0;

          // Deterministic micro-interference pattern across channels
          const wave =
            (((px * 17 + py * 31) ^ (px * 7 - py * 13)) & 7) - 3.5;
          const shiftR = wave * 1.4;
          const shiftG = -wave * 1.1;
          const shiftB = ((px + py) % 3 === 0 ? 3 : -2) + wave * 0.9;

          data[i] = Math.min(255, Math.max(0, data[i] + shiftR));
          data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + shiftG));
          data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + shiftB));
        }

        ctx.putImageData(imageData, 0, 0);
      } catch {
        // Fallback silently if pixel read is restricted
      }

      // Bake subtle diagonal attribution overlay directly onto canvas pixels
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(-Math.PI / 6);
      const fontSize = Math.max(11 * dpr, Math.round(canvas.width * 0.032));
      ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = 'rgba(255, 253, 249, 0.11)';
      ctx.textAlign = 'center';

      const stepX = fontSize * 12;
      const stepY = fontSize * 5.2;
      for (let y = -canvas.height; y <= canvas.height; y += stepY) {
        for (let x = -canvas.width; x <= canvas.width; x += stepX) {
          ctx.fillText(watermarkText, x, y);
        }
      }
      ctx.restore();
    };

    img.onload = () => {
      if (cancelled) return;
      imgRef.current = img;
      setStatus('ready');
      window.requestAnimationFrame(drawPortrait);
    };

    img.onerror = () => {
      if (cancelled) return;
      setStatus('error');
    };

    img.src = src;

    const observer = new ResizeObserver(() => {
      if (imgRef.current) {
        drawPortrait();
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [src, watermarkText]);

  if (status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE2D6] dark:bg-[#26231F] text-[#57534E] dark:text-[#B8B0A4] p-6 text-center ${className}`}
      >
        <BookOpen className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif-editorial text-lg text-[#1C1B19] dark:text-[#F5F1EA]">
          Eifa Mirza
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`relative w-full h-full overflow-hidden protected-surface ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="w-full h-full block protected-media"
      />
      {/* Transparent overlay blocking direct canvas interaction */}
      <div aria-hidden="true" className="absolute inset-0 bg-transparent" />
    </div>
  );
}
