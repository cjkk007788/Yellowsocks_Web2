import { useState } from 'react';
import { X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

interface ImageDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  description?: string;
}

export function ImageDetailModal({ isOpen, onClose, imageUrl, title, description }: ImageDetailModalProps) {
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  if (!isOpen) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const elem = e.currentTarget;
    const { top, left, width, height } = elem.getBoundingClientRect();
    
    // 마우스 위치 계산 (이미지 내부 좌표)
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setMagnifierPosition({ x, y });
    
    // 확대경 위치 (커서 기준)
    setCursorPosition({ 
      x: e.clientX - left, 
      y: e.clientY - top 
    });
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl max-h-[90vh] p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="icon"
          className="absolute -top-2 -right-2 z-10 bg-white hover:bg-slate-100 rounded-full"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </Button>
        <div className="bg-white rounded-lg p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
          <h3 className="mb-4 text-center">{title}</h3>
          
          <div 
            className="relative cursor-crosshair"
            onMouseEnter={() => setShowMagnifier(true)}
            onMouseLeave={() => setShowMagnifier(false)}
            onMouseMove={handleMouseMove}
          >
            <ImageWithFallback
              src={imageUrl}
              alt={title}
              className="w-full max-h-[50vh] object-contain rounded mb-4"
            />
            
            {/* 확대경 */}
            {showMagnifier && (
              <div
                className="absolute pointer-events-none border-4 border-amber-500 rounded-full bg-white shadow-2xl overflow-hidden z-20"
                style={{
                  width: '400px',
                  height: '400px',
                  left: `${cursorPosition.x - 200}px`,
                  top: `${cursorPosition.y - 200}px`,
                  backgroundImage: `url(${imageUrl})`,
                  backgroundSize: '500%',
                  backgroundPosition: `${magnifierPosition.x}% ${magnifierPosition.y}%`,
                }}
              />
            )}
          </div>
          
          {description && (
            <div className="border-t pt-4">
              <h4 className="text-slate-700 mb-2">용지 설명</h4>
              <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}