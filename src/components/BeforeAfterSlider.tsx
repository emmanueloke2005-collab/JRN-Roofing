import React, { useState, useRef, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  title?: string;
  category?: string;
  key?: string;
}

export default function BeforeAfterSlider({ beforeImg, afterImg, title, category }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group">
      {/* Interactive Drag Area */}
      <div 
        ref={containerRef}
        className="relative h-64 md:h-72 w-full select-none overflow-hidden cursor-ew-resize bg-brand-charcoal"
        onMouseDown={(e) => {
          e.preventDefault();
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          if (e.touches.length > 0) {
            handleMove(e.touches[0].clientX);
          }
        }}
      >
        {/* After Image (Base) */}
        <img 
          src={afterImg} 
          alt="After professional JRN repair" 
          className="absolute inset-0 h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-4 top-4 bg-brand-terracotta text-white font-display text-sm tracking-wider px-2.5 py-1 rounded shadow-sm z-10 font-bold uppercase">
          AFTER (Fixed)
        </div>

        {/* Before Image (Overlay clipped by percentage) */}
        <div 
          className="absolute inset-0 h-full overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={beforeImg} 
            alt="Before repair damage" 
            className="absolute inset-0 h-full w-[100%] object-cover"
            style={{ width: containerRef.current?.getBoundingClientRect().width || '500px' }}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute left-4 top-4 bg-brand-charcoal text-white font-display text-sm tracking-wider px-2.5 py-1 rounded shadow-sm z-10 font-bold uppercase">
          BEFORE (Damage)
        </div>

        {/* Draggable Divider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Slider visual handle knob */}
          <div className="w-8 h-8 rounded-full bg-brand-terracotta border-2 border-white flex items-center justify-center shadow-lg transform -translate-x-1/2 select-none group-hover:scale-110 transition-transform duration-150">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" className="rotate-90 origin-center" />
            </svg>
          </div>
        </div>

        {/* Floating helper instruction */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white/90 text-xs px-3 py-1 rounded-full pointer-events-none tracking-wide text-center">
          ← Drag or swipe slider to compare work →
        </div>
      </div>

      {/* Caption block */}
      {(title || category) && (
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            {category && (
              <span className="text-xs font-bold text-brand-slate tracking-wider uppercase bg-brand-sand px-2 py-1 rounded">
                {category}
              </span>
            )}
            {title && (
              <h4 className="font-display text-xl text-brand-charcoal uppercase tracking-tight mt-2.5 leading-tight">
                {title}
              </h4>
            )}
          </div>
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">
            Compare the structural restoration and aesthetic matching of original slates or clay tiles after Ben's fix.
          </p>
        </div>
      )}
    </div>
  );
}
