import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  titleFallback?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  loading = 'lazy',
  titleFallback,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F7F2F0] via-[#EDE3DF] to-[#E5D3D6] dark:from-[#342638] dark:via-[#2B1F2E] dark:to-[#403044] p-6 text-center ${className}`}
      >
        <Flower2 className="h-7 w-7 text-[#B77C82]" strokeWidth={1.5} />
        <span className="font-display text-base font-medium text-[#403044] dark:text-[#F7F2F0]">
          {titleFallback || 'The Royal Spa Thane'}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
