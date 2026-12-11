import React, { useState } from 'react';
import { Scale } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#101F35] text-white/80 p-6 border border-[#202A35] ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scale className="w-8 h-8 text-[#B99A5B] mb-2" strokeWidth={1.5} />
        <span className="text-xs tracking-wide text-center text-slate-300 max-w-[200px]">
          {alt}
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
      className={`${aspectClass} ${className}`}
    />
  );
};
