import React, { useState, useRef, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface ImageViewerProps {
  url: string;
  type: 'image' | 'video';
  onClose: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ url, type, onClose }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset scale on open
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleZoom = (direction: 'in' | 'out') => {
    setScale(prev => {
      const newScale = direction === 'in' ? prev + 0.5 : prev - 0.5;
      if (newScale <= 1) {
        setPosition({ x: 0, y: 0 }); // Reset position if zoomed out
        return 1;
      }
      return Math.min(newScale, 4); // Max zoom 4x
    });
  };

  const handleDoubleTap = () => {
    if (scale > 1) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (scale <= 1) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setStartPos({ x: clientX - position.x, y: clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || scale <= 1) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    // Add logic to keep image within bounds could go here
    setPosition({ x: clientX - startPos.x, y: clientY - startPos.y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black animate-in fade-in duration-300 flex flex-col">
      {/* Header Actions */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
        <button onClick={onClose} className="p-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors">
          <X size={24} />
        </button>
        
        {type === 'image' && (
           <div className="flex gap-4">
              <button onClick={() => handleZoom('out')} className="p-2 text-white/80 hover:text-white"><ZoomOut size={24} /></button>
              <button onClick={() => handleZoom('in')} className="p-2 text-white/80 hover:text-white"><ZoomIn size={24} /></button>
           </div>
        )}
      </div>

      {/* Main Content Area */}
      <div 
        ref={containerRef}
        className="flex-1 flex items-center justify-center overflow-hidden cursor-move touch-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
        onDoubleClick={handleDoubleTap}
      >
        <div 
           style={{ 
             transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
             transition: isDragging ? 'none' : 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
           }}
           className="relative max-w-full max-h-full"
        >
          {type === 'image' ? (
            <img 
              src={url} 
              alt="Full Screen" 
              className="max-w-screen max-h-screen object-contain pointer-events-none select-none"
            />
          ) : (
            <video 
              src={url} 
              className="max-w-screen max-h-screen object-contain"
              controls
              autoPlay
            />
          )}
        </div>
      </div>
      
      {type === 'image' && (
         <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none">
            <p className="text-white/50 text-xs font-medium bg-black/40 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
                Double tap to Zoom • Drag to Pan
            </p>
         </div>
      )}
    </div>
  );
};

export default ImageViewer;