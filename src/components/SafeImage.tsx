import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

/**
 * Resilient image component with built-in drag, right-click, and long-press deterrents
 * plus a warm editorial fallback if an asset fails to load.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE2D6] dark:bg-[#26231F] text-[#57534E] dark:text-[#B8B0A4] p-6 text-center ${className}`}
      >
        <BookOpen className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif-editorial text-lg text-[#1C1B19] dark:text-[#F5F1EA]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full protected-surface"
      onContextMenu={(e) => e.preventDefault()}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        draggable={false}
        referrerPolicy="no-referrer"
        onDragStart={(e) => e.preventDefault()}
        onError={() => setHasError(true)}
        className={`protected-media ${className}`}
      />
      {/* Transparent interaction guard preventing direct drag/save context target */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-transparent"
      />
    </div>
  );
}
