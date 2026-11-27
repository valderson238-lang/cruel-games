import { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ProductImage({ src, alt, className = '' }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1B22] via-[#141418] to-[#0D0D10] text-zinc-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Gamepad2 className="w-9 h-9 text-[#DC2626] mb-2 opacity-80" strokeWidth={1.5} />
        <span className="text-xs font-medium text-zinc-400 line-clamp-2 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
