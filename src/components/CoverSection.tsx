import { useState } from 'react';
import { Check, Code2, Copy, ExternalLink, Link2, Play, Printer } from 'lucide-react';
import { STUDENT_INFO } from '../data/portfolioData';
import { sanitizeExternalUrl } from '../utils/scoring';
import { QrCodeSvg } from './QrCodeSvg';
import { SafeImage } from './SafeImage';
import type { LightboxItem } from './LightboxModal';

interface CoverSectionProps {
  portfolioUrl: string;
  videoUrl: string;
  onSaveVideoUrl: (url: string) => void;
  onStartPresentation: () => void;
  onOpenExportHtml: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export function CoverSection({
  portfolioUrl,
  videoUrl,
  onSaveVideoUrl,
  onStartPresentation,
  onOpenExportHtml,
  onOpenLightbox,
}: CoverSectionProps) {
  const [copied, setCopied] = useState(false);
  const [editingVideo, setEditingVideo] = useState(false);
  const [draftVideo, setDraftVideo] = useState(videoUrl);
  const [videoError, setVideoError] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftVideo.trim();
    if (!trimmed) {
      onSaveVideoUrl('');
      setVideoError(null);
      setEditingVideo(false);
      return;
    }
    const clean = sanitizeExternalUrl(trimmed);
    if (!clean) {
      setVideoError('Enter a valid https:// or http:// presentation video URL.');
      return;
    }
    setVideoError(null);
    onSaveVideoUrl(clean);
    setDraftVideo(clean);
    setEditingVideo(false);
  };

  const activeQrUrl = videoUrl || portfolioUrl;
  const activeQrLabel = videoUrl ? 'presentation video' : 'web portfolio';

  return (
    <section
      id="cover"
      aria-labelledby="cover-title"
      className="print-page border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-9 lg:py-9">
        {/* Institutional Lockup */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            <SafeImage
              src={STUDENT_INFO.umkLogo}
              alt="Universiti Malaysia Kelantan logo"
              loading="eager"
              className="h-14 w-auto shrink-0 bg-white p-1 border border-hairline object-contain sm:h-16"
            />
            <div className="min-w-0 space-y-0.5">
              <p className="text-sm font-semibold text-ink">{STUDENT_INFO.institution}</p>
              <p className="text-xs text-ink-muted">{STUDENT_INFO.faculty}</p>
              <p className="font-mono text-xs text-ink-subtle tabular-nums break-words">
                {STUDENT_INFO.courseCode} {STUDENT_INFO.courseTitle} · {STUDENT_INFO.assignment}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-ink-subtle">Page 01 of Web Portfolio</p>
            <p className="text-sm font-medium text-ink">{STUDENT_INFO.submissionWeek} Submission</p>
          </div>
        </div>

        {/* Split Exhibition Hero */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-crimson">
                {STUDENT_INFO.projectSubtitle} · {STUDENT_INFO.courseCode}
              </p>

              <h1
                id="cover-title"
                className="font-serif text-[2.25rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]"
              >
                {STUDENT_INFO.projectTitle}
              </h1>

              <p className="max-w-xl text-[15px] leading-relaxed text-ink-muted">
                A complete creative journey documenting ideation, line art construction, colour
                theory exploration, and final cel-shaded rendering for CMT3222 Digital Illustration.
              </p>

              {/* Student Dossier Card */}
              <div className="flex flex-col gap-4 border-y border-hairline py-4 sm:flex-row sm:items-center sm:gap-5">
                <SafeImage
                  src={STUDENT_INFO.portrait}
                  alt={`Portrait of ${STUDENT_INFO.name}`}
                  loading="eager"
                  className="h-28 w-[5.5rem] shrink-0 border border-hairline object-cover object-top bg-surface"
                />
                <dl className="grid min-w-0 flex-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-subtle">Student Name</dt>
                    <dd className="text-sm font-semibold text-ink">{STUDENT_INFO.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-subtle">Matric Number</dt>
                    <dd className="font-mono text-sm font-medium text-ink tabular-nums">
                      {STUDENT_INFO.matricNo}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-subtle">Tutorial Group</dt>
                    <dd className="font-mono text-sm text-ink">{STUDENT_INFO.tutorialGroup}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-subtle">Course Lecturer</dt>
                    <dd className="text-sm font-medium text-ink">{STUDENT_INFO.lecturer}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Links, QR Code & Primary Action */}
            <div className="mt-5 space-y-5">
              <div className="flex min-w-0 flex-col gap-4 bg-surface border border-hairline p-4 sm:flex-row sm:items-center sm:gap-5">
                <div className="shrink-0 self-start sm:self-center">
                  <QrCodeSvg value={activeQrUrl} size={96} label={activeQrLabel} />
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <p className="text-xs font-medium text-ink">
                      {videoUrl ? 'Presentation Video & Portfolio Link' : 'Web Portfolio Link & QR'}
                    </p>
                    <a
                      href={portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={portfolioUrl}
                      className="mt-0.5 block break-all sm:truncate print:whitespace-normal print:break-all font-mono text-xs text-crimson underline underline-offset-4 hover:text-crimson-hover"
                    >
                      {portfolioUrl}
                    </a>
                  </div>

                  {videoUrl && !editingVideo && (
                    <div className="text-xs">
                      <span className="text-ink-subtle">Video (5–7 min): </span>
                      <a
                        href={videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-mono text-navy underline underline-offset-4"
                      >
                        {videoUrl}
                      </a>
                    </div>
                  )}

                  {editingVideo ? (
                    <form onSubmit={handleVideoSubmit} className="space-y-2 no-print">
                      <label htmlFor="video-url-input" className="sr-only">
                        Presentation video link
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id="video-url-input"
                          type="url"
                          value={draftVideo}
                          onChange={(e) => setDraftVideo(e.target.value)}
                          placeholder="https://youtu.be/... (5–7 min video)"
                          className="min-w-0 flex-1 border border-hairline bg-paper px-3 py-1.5 text-xs text-ink"
                        />
                        <div className="flex gap-2">
                          <button
                            type="submit"
                            className="bg-ink px-3 py-1.5 text-xs font-medium text-surface hover:bg-crimson transition-colors whitespace-nowrap"
                          >
                            Save Link
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingVideo(false);
                              setVideoError(null);
                              setDraftVideo(videoUrl);
                            }}
                            className="border border-hairline px-3 py-1.5 text-xs text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                      {videoError && <p className="text-xs text-crimson">{videoError}</p>}
                    </form>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Link copied' : 'Copy link'}</span>
                      </button>
                      <span className="text-hairline" aria-hidden="true">
                        /
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftVideo(videoUrl);
                          setEditingVideo(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                      >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{videoUrl ? 'Edit video link' : 'Attach video link'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 no-print">
                <button
                  type="button"
                  onClick={onStartPresentation}
                  className="inline-flex items-center gap-2 bg-crimson px-5 py-2.5 text-sm font-medium text-surface hover:bg-crimson-hover transition-colors whitespace-nowrap"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Start Presentation</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenExportHtml}
                  className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>Export HTML</span>
                </button>
                <a
                  href="#rubric"
                  className="inline-flex items-center gap-1.5 px-1 py-2 text-sm font-medium text-ink-muted underline underline-offset-4 hover:text-ink transition-colors whitespace-nowrap"
                >
                  <span>Jump to Rubric</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Final Illustration Plate */}
          <div className="flex min-w-0 flex-col lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: 'Assignment 3 — Final Rendered Artwork',
                  figure: 'Cover Plate · Tanjiro × Captain America',
                  src: '/assets/portfolio/a3-final.png',
                  alt: 'Final rendered digital illustration of Tanjiro x Captain America leaping with sword and shield',
                  caption:
                    'Final cel-shaded concept art featuring Scheme 2 (crimson, warm ivory, heroic gold) and dynamic diagonal graphic panels.',
                  pdfUrl: STUDENT_INFO.originalPdfs.assignment3,
                  pdfLabel: 'Assignment 3 PDF',
                })
              }
              className="group relative flex h-full w-full flex-col border border-hairline bg-surface p-3.5 text-left transition-colors hover:border-ink/40 sm:p-5"
              aria-label="Inspect Assignment 3 Final Artwork in fullscreen"
            >
              <div className="flex flex-1 items-center justify-center overflow-hidden bg-surface">
                <SafeImage
                  src="/assets/portfolio/a3-final.png"
                  alt="Final rendered digital illustration of Tanjiro x Captain America"
                  loading="eager"
                  className="h-full max-h-[455px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5 text-xs">
                <span className="font-serif italic text-ink-muted">
                  Plate 01 — Assignment 3 Final Illustration
                </span>
                <span className="text-ink-subtle group-hover:text-crimson transition-colors whitespace-nowrap">
                  Expand
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width Utility Summary Row */}
        <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-hairline pt-5 sm:grid-cols-4">
          <div>
            <dt className="text-xs text-ink-subtle">Course Structure</dt>
            <dd className="mt-1 text-sm font-medium text-ink">Assignments 1, 2 &amp; 3</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">Ideation Studies</dt>
            <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
              5 Pencil Concepts
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">Colour Exploration</dt>
            <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
              2 Hex Schemes · 16 Swatches
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-subtle">Presentation Target</dt>
            <dd className="mt-1 font-mono text-sm font-medium text-ink tabular-nums">
              5–7 Minutes · 10 Slides
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
