import {useRef} from 'react';
import {ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut} from 'lucide-react';
import {buildPhotoSrcSet, type CarouselPhoto} from '../data/assetData';

interface PhotoLightboxProps {
  photo: CarouselPhoto;
  currentIndex: number;
  total: number;
  zoomed: boolean;
  onToggleZoom: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PhotoLightbox({
  photo,
  currentIndex,
  total,
  zoomed,
  onToggleZoom,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxProps) {
  const touchStart = useRef<{x: number; y: number} | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed) return;
    const touch = e.touches[0];
    if (!touch) return;
    touchStart.current = {x: touch.clientX, y: touch.clientY};
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || !touchStart.current) return;
    const touch = e.changedTouches[0];
    if (touch) {
      const dx = touch.clientX - touchStart.current.x;
      const dy = touch.clientY - touchStart.current.y;
      if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext();
        else onPrev();
      }
    }
    touchStart.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0E11]/95 p-2 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[95dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#121417] text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#E28A6B]">
            <span>{photo.sectorLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#9BA0AA] tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleZoom}
              aria-label={zoomed ? 'Reducir zoom' : 'Acercar fotografía'}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-white transition-colors hover:border-[#C2451F] cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Ajustar</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Zoom</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista ampliada"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#C2451F] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className={`relative flex-1 bg-[#0A0C0E] ${
            zoomed
              ? 'overflow-auto touch-pan-x touch-pan-y'
              : 'flex items-center justify-center overflow-hidden'
          }`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={photo.src}
            srcSet={buildPhotoSrcSet(photo)}
            sizes="(max-width: 1024px) 96vw, 1024px"
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            decoding="async"
            draggable={false}
            onClick={onToggleZoom}
            className={
              zoomed
                ? 'w-[175%] max-w-none sm:w-[140%] h-auto cursor-zoom-out select-none'
                : 'max-h-[74dvh] w-full object-contain cursor-zoom-in select-none transition-transform duration-150'
            }
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3.5 sm:px-6">
          <p className="text-xs sm:text-sm font-medium text-white">
            {photo.title}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Foto anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#C2451F] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Siguiente foto"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#C2451F] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
