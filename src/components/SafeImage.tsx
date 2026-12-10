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
 * Resilient image component that prevents broken frames with a warm editorial fallback.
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
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
