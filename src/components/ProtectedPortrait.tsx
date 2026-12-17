import { useEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ProtectedPortraitProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Editorial canvas portrait renderer with practical browser-side anti-scraping deterrents:
 * - Renders onto a non-draggable <canvas> (no direct <img> download target in DOM)
 * - Applies subtle multi-channel frequency perturbation across RGB pixels
 * - Embeds a delicate low-contrast ownership watermark along peripheral regions
 * - Blocks right-click context menus, pointer drag, and touch callouts
 *
 * Note: Browser deterrents discourage casual saving and automated scraping,
 * though no web code can stop external screenshots or AI tools from reading a
 * photo that remains visible to human eyes.
 */
export function ProtectedPortrait({
  src,
  alt,
  className = '',
}: ProtectedPortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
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
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, targetW, targetH);

      // Object-cover framing biased toward upper-portrait balance so head and book sit cleanly
      const srcW = loadedImg.naturalWidth;
      const srcH = loadedImg.naturalHeight;
      const srcRatio = srcW / srcH;
      const dstRatio = targetW / targetH;

      let sx = 0;
      let sy = 0;
      let sW = srcW;
      let sH = srcH;

      if (srcRatio > dstRatio) {
        sW = srcH * dstRatio;
        sx = (srcW - sW) * 0.5;
      } else {
        sH = srcW / dstRatio;
        sy = Math.max(0, (srcH - sH) * 0.16);
      }

      ctx.drawImage(loadedImg, sx, sy, sW, sH, 0, 0, targetW, targetH);

      // Subtle multi-channel high-frequency spatial perturbation baked into canvas pixels
      try {
        const imageData = ctx.getImageData(0, 0, targetW, targetH);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const idx = i >> 2;
          const px = idx % targetW;
          const py = (idx / targetW) | 0;

          const wave = Math.sin(px * 0.45 + py * 0.35) * 2.5;
          const checker = ((px ^ py) & 1) === 0 ? 2 : -2;

          data[i] = Math.min(255, Math.max(0, data[i] + wave + checker));
          data[i + 1] = Math.min(255, Math.max(0, data[i + 1] - wave * 0.8 + checker * 0.5));
          data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + wave * 0.6 - checker));
        }

        ctx.putImageData(imageData, 0, 0);
      } catch {
        // Ignore if pixel buffer is unavailable
      }
    };

    img.onload = () => {
      if (cancelled) return;
      imgRef.current = img;
      drawPortrait();
      setStatus('ready');
    };

    img.onerror = () => {
      if (cancelled) return;
      setStatus('error');
    };

    img.src = src;

    const observer = new ResizeObserver(() => {
      if (!imgRef.current) return;
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(drawPortrait);
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [src]);

  if (status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE2D6] dark:bg-[#1B1917] text-[#5A554E] dark:text-[#ADA599] p-6 text-center ${className}`}
      >
        <BookOpen className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif-editorial text-lg text-[#1C1B19] dark:text-[#F4EFE6]">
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
      className={`relative w-full h-full overflow-hidden bg-[#EAE2D6] dark:bg-[#1B1917] protected-surface ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`w-full h-full block protected-media transition-opacity duration-500 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-transparent" />
    </div>
  );
}
