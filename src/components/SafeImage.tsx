import React, {useState} from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#E8DDF5] via-[#F2EBF9] to-[#FFE0D3] ${className}`}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
      {failed && fallbackLabel && (
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
          <span className="font-display text-lg font-bold text-[#4B2A7B]/60">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
};
