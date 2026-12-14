import { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';
import type { ArtworkAsset } from '../config/artworkAssets';

interface ArtworkImageProps {
  asset: ArtworkAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function ArtworkImage({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  sizes,
}: ArtworkImageProps) {
  const [currentSrc, setCurrentSrc] = useState(asset.src);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(asset.src);
    setFailed(false);
    setLoaded(false);
  }, [asset.src]);

  const handleError = () => {
    if (currentSrc !== asset.fallbackSrc && asset.fallbackSrc) {
      setCurrentSrc(asset.fallbackSrc);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#151515] border border-[#282828] text-center p-6 ${className}`}
        role="img"
        aria-label={asset.alt}
      >
        <Palette
          className="w-7 h-7 text-[#C49A52]/70 mb-3"
          strokeWidth={1.25}
          aria-hidden="true"
        />
        <p className="font-serif text-lg text-[#F5F0E8]">{asset.targetFilename}</p>
        <p className="mt-1 text-xs text-[#A5A5A5]">
          Add artwork photo to /public/images/{asset.targetFilename}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#151515] ${className}`}>
      <img
        src={currentSrc}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
