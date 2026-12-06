import React, { useCallback, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPosition?: number;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  title,
  beforeAlt,
  afterAlt,
  initialPosition = 50,
}) => {
  const [position, setPosition] = useState<number>(initialPosition);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relativeX = clientX - rect.left;
    const nextPercent = Math.min(100, Math.max(0, (relativeX / rect.width) * 100));
    setPosition(nextPercent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture was already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 3;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + step));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="w-full space-y-3">
      {/* Force physical LTR coordinates so dragging RIGHT always reveals AFTER (left -> right) */}
      <div
        ref={containerRef}
        dir="ltr"
        role="slider"
        tabIndex={0}
        aria-label={`مقایسه قبل و بعد: ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="relative w-full aspect-[16/9] overflow-hidden bg-[#141413] select-none touch-none cursor-ew-resize border border-[#141413]/15 focus-visible:ring-2 focus-visible:ring-[#9C7E54]"
      >
        {/* Base Layer: BEFORE image underneath */}
        <ResilientImage
          src={beforeImage}
          alt={beforeAlt || `${title} - وضعیت قبل از بازسازی`}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Top Layer: AFTER image clipped dynamically from the right edge.
            When handle moves RIGHT (position increases), inset-right shrinks, revealing MORE of AFTER. */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={afterImage}
            alt={afterAlt || `${title} - نتیجه نهایی پس از بازسازی`}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* AFTER Label (Physical Left Side) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-4 left-4 z-20 px-3 py-1.5 bg-[#141413]/85 backdrop-blur-sm text-white text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity duration-200 ${
            position < 12 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          AFTER
        </div>

        {/* BEFORE Label (Physical Right Side) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-4 right-4 z-20 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-[#141413] text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity duration-200 ${
            position > 88 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          BEFORE
        </div>

        {/* Vertical Divider Line + Circular Draggable Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2 flex items-center justify-center"
        >
          <div className="w-[2px] h-full bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]" />

          <div
            className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#141413] border border-[#141413]/20 shadow-xl flex items-center justify-center transition-transform duration-150 ${
              isDragging ? 'scale-110 ring-4 ring-[#9C7E54]/30' : 'hover:scale-105'
            }`}
          >
            <ChevronLeft className="w-4 h-4 -mr-0.5" strokeWidth={2} />
            <ChevronRight className="w-4 h-4 -ml-0.5" strokeWidth={2} />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5954]">
        <span>دستگیره را به سمت راست بکشید تا نتیجه نهایی (AFTER) بیشتر نمایان شود.</span>
        <span className="tabular-nums font-editorial" dir="ltr">
          AFTER {Math.round(position)}% · BEFORE {Math.round(100 - position)}%
        </span>
      </div>
    </div>
  );
};
