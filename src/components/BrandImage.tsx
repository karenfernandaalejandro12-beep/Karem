import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function BrandImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: BrandImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F6F8] to-[#E6EDF3] text-[#062134] p-6 text-center"
      >
        <Shirt className="w-8 h-8 text-[#26B8C1] mb-2" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide text-[#062134]">
          {fallbackTitle || 'FITNESS & ACTIVE'}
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
