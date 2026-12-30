import { useState } from 'react';
import { Trash2, Upload } from 'lucide-react';
import { DEVELOPMENT_STAGES, type DevStage } from '../data/portfolioData';
import { isValidImageDataUrl } from '../utils/scoring';
import { SafeImage } from './SafeImage';

export interface CustomScreenshot {
  id: string;
  label: string;
  dataUrl: string;
}

interface ProcessCompareSliderProps {
  customScreenshots: CustomScreenshot[];
  onAddScreenshot: (shot: CustomScreenshot) => void;
  onRemoveScreenshot: (id: string) => void;
}

export function ProcessCompareSlider({
  customScreenshots,
  onAddScreenshot,
  onRemoveScreenshot,
}: ProcessCompareSliderProps) {
  const [leftId, setLeftId] = useState<DevStage['id']>('lineart');
  const [rightId, setRightId] = useState<DevStage['id']>('final');
  const [splitPct, setSplitPct] = useState(50);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const leftStage = DEVELOPMENT_STAGES.find((s) => s.id === leftId) ?? DEVELOPMENT_STAGES[0];
  const rightStage = DEVELOPMENT_STAGES.find((s) => s.id === rightId) ?? DEVELOPMENT_STAGES[3];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a PNG, JPEG, or WebP screenshot file.');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError('Screenshot must be under 2.5 MB for local browser storage.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!isValidImageDataUrl(result)) {
        setUploadError('Unsupported image format.');
        return;
      }
      setUploadError(null);
      onAddScreenshot({
        id: `${Date.now()}`,
        label: file.name.replace(/\.[^.]+$/, ''),
        dataUrl: result,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="print-page border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
        <div className="mb-10 space-y-1.5">
          <p className="font-mono text-xs text-crimson tabular-nums">
            06 · Development Process · Assignments 2 &amp; 3
          </p>
          <h2
            id="process-heading"
            className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
          >
            Stage-by-Stage Progression Explorer
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
            Interactive comparison built directly from the submitted Assignment 2 and 3 artwork
            plates. Drag the divider to inspect how clean line art transforms through two colour
            schemes into the final cel-shaded render.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Interactive Wipe Comparison */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <label htmlFor="compare-left" className="text-ink-subtle">
                  Left
                </label>
                <select
                  id="compare-left"
                  value={leftId}
                  onChange={(e) => setLeftId(e.target.value as DevStage['id'])}
                  className="border border-hairline bg-surface px-2.5 py-1.5 text-xs font-medium text-ink"
                >
                  {DEVELOPMENT_STAGES.map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {stage.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <label htmlFor="compare-right" className="text-ink-subtle">
                  Right
                </label>
                <select
                  id="compare-right"
                  value={rightId}
                  onChange={(e) => setRightId(e.target.value as DevStage['id'])}
                  className="border border-hairline bg-surface px-2.5 py-1.5 text-xs font-medium text-ink"
                >
                  {DEVELOPMENT_STAGES.map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {stage.shortLabel}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="relative aspect-[1060/1440] w-full max-w-[540px] mx-auto overflow-hidden border border-hairline bg-white select-none">
              {/* Base Right Layer */}
              <SafeImage
                src={rightStage.image}
                alt={`${rightStage.label} stage`}
                loading="eager"
                className="absolute inset-0 h-full w-full object-contain pointer-events-none"
              />

              {/* Clipped Left Layer */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <SafeImage
                  src={leftStage.image}
                  alt={`${leftStage.label} stage`}
                  loading="eager"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Crisp Divider Line */}
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-ink/80"
                style={{ left: `${splitPct}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 bg-surface shadow-sm text-xs font-mono text-ink">
                  ↔
                </div>
              </div>

              {/* Stage Labels at Base */}
              <div className="pointer-events-none absolute bottom-3 left-3 bg-surface/95 border border-hairline px-2.5 py-1 font-mono text-[11px] text-ink">
                {leftStage.shortLabel}
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 bg-surface/95 border border-hairline px-2.5 py-1 font-mono text-[11px] text-ink">
                {rightStage.shortLabel}
              </div>

              {/* Accessible Range Scrubber Overlay */}
              <input
                type="range"
                min={0}
                max={100}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label={`Compare ${leftStage.shortLabel} and ${rightStage.shortLabel} reveal position`}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <p className="text-center font-mono text-xs text-ink-subtle tabular-nums no-print">
              Drag horizontally or adjust slider · Split {splitPct}%
            </p>
          </div>

          {/* Stage Breakdown & Optional Screenshot Slots */}
          <div className="lg:col-span-5 space-y-8">
            <ol className="divide-y divide-hairline border-y border-hairline">
              {DEVELOPMENT_STAGES.map((stage) => {
                const isSelected = stage.id === leftId || stage.id === rightId;
                return (
                  <li key={stage.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-ink">
                        {stage.label}
                      </h3>
                      <span
                        className={`font-mono text-xs tabular-nums whitespace-nowrap ${
                          isSelected ? 'text-crimson font-medium' : 'text-ink-subtle'
                        }`}
                      >
                        {stage.step}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-subtle">{stage.assignment}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stage.notes}</p>
                  </li>
                );
              })}
            </ol>

            {/* Optional Software Workspace Screenshot Upload */}
            <div className="border border-hairline bg-surface p-5 space-y-3 no-print">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    Optional Software Workspace Screenshots
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    No raw app-window screenshots were included in the uploaded PDFs. Attach layer
                    panel or tablet captures here to display and print with this portfolio.
                  </p>
                </div>
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Image</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>
              {uploadError && <p className="text-xs text-crimson">{uploadError}</p>}
              {customScreenshots.length > 0 && (
                <ul className="grid grid-cols-2 gap-3 pt-2">
                  {customScreenshots.map((shot) => (
                    <li key={shot.id} className="border border-hairline bg-paper p-2 space-y-1.5">
                      <img
                        src={shot.dataUrl}
                        alt={shot.label}
                        className="aspect-video w-full object-cover bg-white"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[11px] text-ink-muted">{shot.label}</span>
                        <button
                          type="button"
                          onClick={() => onRemoveScreenshot(shot.id)}
                          aria-label={`Remove screenshot ${shot.label}`}
                          className="text-ink-subtle hover:text-crimson transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
