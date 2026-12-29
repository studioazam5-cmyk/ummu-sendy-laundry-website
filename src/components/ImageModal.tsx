import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '../data/siteData';
import { SafeImage } from './BrandIcons';

interface ImageModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageModal({ items, activeIndex, onClose, onChangeIndex }: ImageModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const currentIndex = activeIndex;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null) return null;
  const item = items[activeIndex];
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-[#191278]">{item.caption}</h3>
            {item.detail ? (
              <p className="truncate text-xs text-slate-600">{item.detail}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tampilan gambar"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#191278] focus-visible:outline-2 focus-visible:outline-[#191278]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-[#F2F1FE]/60 p-4 sm:p-6">
          <SafeImage
            src={item.src}
            alt={item.alt}
            fallbackLabel={item.caption}
            className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain shadow-sm"
          />

          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Gambar sebelumnya"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#191278] shadow-md transition-all hover:bg-white focus-visible:outline-2 focus-visible:outline-[#191278]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Gambar berikutnya"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#191278] shadow-md transition-all hover:bg-white focus-visible:outline-2 focus-visible:outline-[#191278]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
