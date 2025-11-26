import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImageWithZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageWithZoom({ src, alt, className }: ImageWithZoomProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <ImageWithFallback
        src={src}
        alt={alt}
        className={`${className} transition-transform cursor-pointer`}
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
      />
      
      {/* 확대 모달 */}
      {isZoomed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 pointer-events-none">
          <div className="max-w-2xl max-h-[80vh] p-4">
            <ImageWithFallback
              src={src}
              alt={alt}
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
