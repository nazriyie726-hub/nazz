import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxItem {
  title: string;
  figure?: string;
  caption?: string;
  src: string;
  alt: string;
  pdfUrl?: string;
  pdfLabel?: string;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 sm:p-8 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col bg-surface shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            {item.figure && (
              <p className="font-mono text-xs text-ink-subtle tabular-nums">{item.figure}</p>
            )}
            <h3 className="truncate font-serif text-lg font-medium text-ink sm:text-xl">
              {item.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            {item.pdfUrl && (
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink-muted hover:text-ink border border-hairline transition-colors whitespace-nowrap"
              >
                <span>{item.pdfLabel || 'Open PDF'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close artwork viewer"
              className="inline-flex h-9 w-9 items-center justify-center text-ink hover:bg-stone-wash transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-paper p-4 sm:p-6 flex items-center justify-center">
          <SafeImage
            src={item.src}
            alt={item.alt}
            loading="eager"
            className="max-h-[70vh] w-auto max-w-full object-contain bg-white"
          />
        </div>

        {item.caption && (
          <div className="border-t border-hairline bg-surface px-5 py-3.5 sm:px-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">{item.caption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
