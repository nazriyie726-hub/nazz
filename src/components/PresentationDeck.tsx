import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import { PRESENTATION_SLIDES, STUDENT_INFO } from '../data/portfolioData';
import { formatElapsedTime, getVideoPacingStatus } from '../utils/scoring';
import { SafeImage } from './SafeImage';

interface PresentationDeckProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PresentationDeck({ isOpen, onClose }: PresentationDeckProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const totalSlides = PRESENTATION_SLIDES.length;
  const slide = PRESENTATION_SLIDES[slideIndex];
  const pacing = getVideoPacingStatus(elapsedSeconds);
  const progressPct = ((slideIndex + 1) / totalSlides) * 100;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setSlideIndex((i) => Math.min(totalSlides - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIndex((i) => Math.max(0, i - 1));
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, totalSlides]);

  useEffect(() => {
    if (!isOpen || !timerRunning) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, timerRunning]);

  if (!isOpen) return null;

  const hasTwoImages = Boolean(slide.image && slide.secondaryImage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation slide deck"
      className="fixed inset-0 z-50 flex flex-col bg-paper text-ink no-print"
    >
      {/* Top Presentation Bar */}
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline bg-surface px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-mono text-xs text-crimson font-medium whitespace-nowrap">
            {slide.topicTag}
          </span>
          <span className="text-hairline" aria-hidden="true">
            /
          </span>
          <span className="truncate text-xs text-ink-muted">
            {STUDENT_INFO.courseCode} · {slide.durationHint}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Rehearsal Timer */}
          <div className="hidden items-center gap-2 border border-hairline bg-paper px-2.5 py-1 md:flex">
            <span
              className={`font-mono text-xs font-medium tabular-nums ${
                pacing.tone === 'target'
                  ? 'text-navy'
                  : pacing.tone === 'over'
                    ? 'text-crimson'
                    : 'text-ink'
              }`}
              title={pacing.label}
            >
              {formatElapsedTime(elapsedSeconds)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={timerRunning ? 'Pause rehearsal timer' : 'Start rehearsal timer'}
              className="text-ink-muted hover:text-ink transition-colors"
            >
              {timerRunning ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setElapsedSeconds(0);
              }}
              aria-label="Reset rehearsal timer"
              className="text-ink-muted hover:text-ink transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-pressed={showNotes}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              showNotes
                ? 'border-ink bg-ink text-surface'
                : 'border-hairline bg-surface text-ink-muted hover:text-ink'
            }`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Notes</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit presentation mode"
            className="inline-flex items-center gap-1 border border-hairline px-3 py-1.5 text-xs font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* Thin Progress Track */}
      <div className="h-0.5 w-full shrink-0 bg-hairline">
        <div
          className="h-full bg-crimson transition-all duration-200 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 overflow-auto p-6 sm:p-10 flex items-center justify-center">
        <div className="w-full max-w-6xl border border-hairline bg-surface p-6 sm:p-10 lg:p-12 shadow-sm">
          <div
            className={`grid items-center gap-8 ${
              slide.image ? 'lg:grid-cols-12 lg:gap-12' : 'max-w-3xl mx-auto text-left'
            }`}
          >
            <div className={`${slide.image ? 'lg:col-span-5' : ''} space-y-6`}>
              <div className="space-y-2">
                <p className="font-mono text-xs text-crimson tabular-nums">
                  Slide {String(slide.index).padStart(2, '0')} / {totalSlides} · {slide.topicTag}
                </p>
                <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
                  {slide.title}
                </h2>
                {slide.subtitle && (
                  <p className="text-sm font-medium text-ink-subtle">{slide.subtitle}</p>
                )}
              </div>

              <ul className="space-y-3 border-t border-hairline pt-6 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {slide.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-crimson" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {slide.image && (
              <div
                className={`lg:col-span-7 grid gap-4 ${
                  hasTwoImages ? 'sm:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                <div className="flex items-center justify-center border border-hairline bg-paper p-3">
                  <SafeImage
                    src={slide.image}
                    alt={slide.title}
                    loading="eager"
                    className="max-h-[54vh] w-full object-contain bg-white"
                  />
                </div>
                {slide.secondaryImage && (
                  <div className="flex items-center justify-center border border-hairline bg-paper p-3">
                    <SafeImage
                      src={slide.secondaryImage}
                      alt={`${slide.title} comparison plate`}
                      loading="eager"
                      className="max-h-[54vh] w-full object-contain bg-white"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Optional Speaker Script Notes */}
      {showNotes && (
        <div className="shrink-0 border-t border-hairline bg-stone-wash/60 px-6 py-3.5">
          <div className="mx-auto max-w-6xl flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="shrink-0 font-mono text-[11px] font-medium text-ink-subtle">
              Speaker Script · {slide.durationHint}
            </span>
            <p className="text-sm leading-relaxed text-ink">{slide.speakerNotes}</p>
          </div>
        </div>
      )}

      {/* Slide Controls Footer */}
      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-hairline bg-surface px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
          disabled={slideIndex === 0}
          className="inline-flex items-center gap-1.5 border border-hairline px-4 py-2 text-xs font-medium text-ink hover:bg-stone-wash disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <div className="flex items-center gap-2">
          <span
            data-testid="slide-counter"
            className="font-mono text-xs text-ink-muted tabular-nums"
          >
            Slide {slideIndex + 1} / {totalSlides}
          </span>
          <span className="hidden text-xs text-ink-subtle sm:inline">
            · Use arrow keys to navigate
          </span>
        </div>

        <button
          type="button"
          onClick={() => setSlideIndex((i) => Math.min(totalSlides - 1, i + 1))}
          disabled={slideIndex === totalSlides - 1}
          className="inline-flex items-center gap-1.5 bg-crimson px-4 py-2 text-xs font-medium text-surface hover:bg-crimson-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
