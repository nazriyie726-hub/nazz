import { useEffect, useState } from 'react';
import { Code2, Menu, Printer, X } from 'lucide-react';
import { STUDENT_INFO } from './data/portfolioData';
import { CoverSection } from './components/CoverSection';
import { RubricSection } from './components/RubricSection';
import { ScoringFormSection, type ScoringState } from './components/ScoringFormSection';
import { IdeationSection } from './components/IdeationSection';
import {
  ProcessCompareSlider,
  type CustomScreenshot,
} from './components/ProcessCompareSlider';
import { ArtworkShowcaseSection } from './components/ArtworkShowcaseSection';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { PresentationDeck } from './components/PresentationDeck';
import { ExportHtmlModal } from './components/ExportHtmlModal';

const STORAGE_KEYS = {
  scoring: 'cmt3222_scoring_v1',
  videoUrl: 'cmt3222_video_url_v1',
  screenshots: 'cmt3222_custom_shots_v1',
} as const;

const INITIAL_SCORING: ScoringState = {
  examinerName: '',
  examDate: '',
  comments: '',
  a2Scores: { lineArt: null, colouring: null },
  p4Scores: {
    definition: null,
    statement: null,
    process: null,
    visualLanguage: null,
    technology: null,
    portfolioQuality: null,
  },
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const NAV_LINKS = [
  { href: '#cover', label: 'Cover' },
  { href: '#rubric', label: 'Rubric' },
  { href: '#journey', label: 'Journey' },
  { href: '#artwork', label: 'Artwork' },
  { href: '#reflection', label: 'Reflection' },
];

export default function App() {
  const [scoring, setScoring] = useState<ScoringState>(() =>
    readStorage<ScoringState>(STORAGE_KEYS.scoring, INITIAL_SCORING),
  );
  const [videoUrl, setVideoUrl] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.videoUrl, ''),
  );
  const [customScreenshots, setCustomScreenshots] = useState<CustomScreenshot[]>(() =>
    readStorage<CustomScreenshot[]>(STORAGE_KEYS.screenshots, []),
  );
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [isPresenting, setIsPresenting] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('mode') === 'present' || params.get('autostart') === '1';
  });
  const [isExportingHtml, setIsExportingHtml] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const portfolioUrl =
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1'
      ? window.location.origin
      : STUDENT_INFO.defaultPortfolioUrl;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.scoring, JSON.stringify(scoring));
    } catch {
      // Ignore quota or storage restriction errors silently.
    }
  }, [scoring]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.videoUrl, JSON.stringify(videoUrl));
    } catch {
      // Ignore quota or storage restriction errors silently.
    }
  }, [videoUrl]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.screenshots,
        JSON.stringify(customScreenshots),
      );
    } catch {
      // Ignore quota or storage restriction errors silently.
    }
  }, [customScreenshots]);

  const handleSelectRubricBand = (
    criterion: 'lineArt' | 'colouring',
    defaultScore: number,
  ) => {
    setScoring((prev) => ({
      ...prev,
      a2Scores: { ...prev.a2Scores, [criterion]: defaultScore },
    }));
  };

  const handleAddScreenshot = (shot: CustomScreenshot) => {
    setCustomScreenshots((prev) => [...prev, shot]);
  };

  const handleRemoveScreenshot = (id: string) => {
    setCustomScreenshots((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-paper text-ink overflow-x-clip">
      {/* Three-Zone Single-Row Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-surface/95 backdrop-blur-sm no-print">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
          {/* Zone 1: Single-line wordmark */}
          <a
            href="#cover"
            className="font-serif text-lg font-medium tracking-tight text-ink whitespace-nowrap shrink-0"
          >
            CMT3222 Portfolio
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary portfolio navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-muted underline-offset-8 hover:text-ink hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (+ compact mobile menu trigger on small viewports) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPresenting(true)}
              className="bg-crimson px-4 py-2 text-xs font-medium text-surface hover:bg-crimson-hover transition-colors whitespace-nowrap shrink-0"
            >
              Present
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center border border-hairline text-ink md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-hairline bg-surface px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <CoverSection
          portfolioUrl={portfolioUrl}
          videoUrl={videoUrl}
          onSaveVideoUrl={setVideoUrl}
          onStartPresentation={() => setIsPresenting(true)}
          onOpenExportHtml={() => setIsExportingHtml(true)}
          onOpenLightbox={setLightboxItem}
        />

        <RubricSection
          selectedScores={scoring.a2Scores}
          onSelectBand={handleSelectRubricBand}
          onOpenLightbox={setLightboxItem}
        />

        <ScoringFormSection
          scoring={scoring}
          onChange={setScoring}
          onReset={() => setScoring(INITIAL_SCORING)}
          onOpenLightbox={setLightboxItem}
        />

        <IdeationSection onOpenLightbox={setLightboxItem} />

        <ProcessCompareSlider
          customScreenshots={customScreenshots}
          onAddScreenshot={handleAddScreenshot}
          onRemoveScreenshot={handleRemoveScreenshot}
        />

        <ArtworkShowcaseSection onOpenLightbox={setLightboxItem} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-hairline bg-paper no-print">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="font-serif text-sm font-medium text-ink">
              {STUDENT_INFO.courseCode} {STUDENT_INFO.courseTitle} — {STUDENT_INFO.projectTitle}
            </p>
            <p className="text-xs text-ink-subtle">
              {STUDENT_INFO.name} ({STUDENT_INFO.matricNo}) · {STUDENT_INFO.institution}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
            <a
              href={STUDENT_INFO.originalPdfs.assignment1}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Assignment 1 PDF
            </a>
            <a
              href={STUDENT_INFO.originalPdfs.assignment2}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Assignment 2 PDF
            </a>
            <a
              href={STUDENT_INFO.originalPdfs.assignment3}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Assignment 3 PDF
            </a>
            <button
              type="button"
              onClick={() => setIsExportingHtml(true)}
              className="inline-flex items-center gap-1.5 hover:text-crimson transition-colors whitespace-nowrap"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export HTML</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 hover:text-crimson transition-colors whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Portfolio</span>
            </button>
          </div>
        </div>
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <PresentationDeck isOpen={isPresenting} onClose={() => setIsPresenting(false)} />
      <ExportHtmlModal
        isOpen={isExportingHtml}
        onClose={() => setIsExportingHtml(false)}
        defaultPortfolioUrl={portfolioUrl}
        videoUrl={videoUrl}
      />
    </div>
  );
}
