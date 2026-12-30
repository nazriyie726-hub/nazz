import { useEffect, useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, Globe, Loader2, X } from 'lucide-react';
import {
  COLOR_SCHEMES,
  FINAL_DRAFT,
  IDEATION_SKETCHES,
  REFERENCE_SHEETS,
  STUDENT_INFO,
} from '../data/portfolioData';
import {
  buildIframeEmbedSnippet,
  buildStandalonePortfolioHtml,
} from '../utils/htmlExport';

interface ExportHtmlModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPortfolioUrl: string;
  videoUrl: string;
}

const PORTFOLIO_IMAGE_PATHS = [
  STUDENT_INFO.umkLogo,
  STUDENT_INFO.portrait,
  FINAL_DRAFT.image,
  '/assets/portfolio/a2-lineart.png',
  '/assets/portfolio/a3-final.png',
  ...REFERENCE_SHEETS.map((r) => r.image),
  ...IDEATION_SKETCHES.map((s) => s.image),
  ...COLOR_SCHEMES.map((c) => c.fullSheetImage),
];

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export function ExportHtmlModal({
  isOpen,
  onClose,
  defaultPortfolioUrl,
  videoUrl,
}: ExportHtmlModalProps) {
  const [tab, setTab] = useState<'iframe' | 'html'>('html');
  const [baseUrl, setBaseUrl] = useState(defaultPortfolioUrl);
  const [copied, setCopied] = useState(false);
  const [packagingOffline, setPackagingOffline] = useState(false);
  const [offlineError, setOfflineError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setBaseUrl(defaultPortfolioUrl);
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
  }, [isOpen, defaultPortfolioUrl, onClose]);

  const iframeCode = useMemo(() => buildIframeEmbedSnippet(baseUrl), [baseUrl]);
  const htmlCode = useMemo(
    () => buildStandalonePortfolioHtml({ baseUrl, videoUrl }),
    [baseUrl, videoUrl],
  );

  if (!isOpen) return null;

  const activeCode = tab === 'iframe' ? iframeCode : htmlCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadOfflineHtml = async () => {
    setPackagingOffline(true);
    setOfflineError(null);
    try {
      const uniquePaths = Array.from(new Set(PORTFOLIO_IMAGE_PATHS));
      const embeddedAssets: Record<string, string> = {};

      await Promise.all(
        uniquePaths.map(async (path) => {
          const response = await fetch(path);
          if (!response.ok) return;
          const blob = await response.blob();
          embeddedAssets[path] = await blobToDataUrl(blob);
        }),
      );

      const fullOfflineHtml = buildStandalonePortfolioHtml({
        baseUrl,
        videoUrl,
        embeddedAssets,
      });

      const fileBlob = new Blob([fullOfflineHtml], { type: 'text/html;charset=utf-8' });
      const downloadUrl = URL.createObjectURL(fileBlob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = 'cmt3222-portfolio-muhammad-nazri.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);
    } catch {
      setOfflineError('Could not bundle offline images. Please try again.');
    } finally {
      setPackagingOffline(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export HTML for Google Sites or Wix"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 sm:p-6 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col bg-surface border border-hairline shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-6">
          <div className="space-y-0.5">
            <h2 className="font-serif text-xl font-medium text-ink">
              Export HTML (Google Sites &amp; Wix)
            </h2>
            <p className="text-xs text-ink-muted">
              Copy clean HTML embed code or download a single offline HTML file with all artwork
              embedded.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export HTML dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-ink hover:bg-stone-wash transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-5 sm:p-6 space-y-5">
          {/* Quick Instructions */}
          <div className="grid gap-4 border border-hairline bg-paper p-4 text-xs leading-relaxed text-ink-muted sm:grid-cols-2">
            <div>
              <p className="font-semibold text-ink">Google Sites</p>
              <p className="mt-1">
                Open your site → <strong>Insert</strong> → <strong>Embed</strong> →{' '}
                <strong>Embed code</strong> → paste either the HTML code or the Iframe snippet →{' '}
                <strong>Next → Insert</strong>.
              </p>
            </div>
            <div>
              <p className="font-semibold text-ink">Wix Website</p>
              <p className="mt-1">
                Open Wix Editor → <strong>Add Elements (+)</strong> → <strong>Embed Code</strong> →{' '}
                <strong>Embed HTML</strong> → choose <strong>Code</strong> → paste and click{' '}
                <strong>Update</strong>.
              </p>
            </div>
          </div>

          {/* Base URL + Tabs */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1 space-y-1">
              <label htmlFor="export-base-url" className="block text-xs font-medium text-ink">
                Live Portfolio URL (for image &amp; iframe links)
              </label>
              <input
                id="export-base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="w-full border border-hairline bg-paper px-3 py-2 font-mono text-xs text-ink"
              />
            </div>

            <div
              role="tablist"
              aria-label="Export code format"
              className="inline-flex shrink-0 border border-hairline bg-paper p-0.5"
            >
              <button
                role="tab"
                type="button"
                aria-selected={tab === 'html'}
                onClick={() => setTab('html')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'html' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full HTML</span>
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={tab === 'iframe'}
                onClick={() => setTab('iframe')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  tab === 'iframe' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Iframe Embed</span>
              </button>
            </div>
          </div>

          {/* Code Area */}
          <div className="space-y-2">
            <label htmlFor="export-code-textarea" className="sr-only">
              Generated embed code
            </label>
            <textarea
              id="export-code-textarea"
              readOnly
              value={activeCode}
              rows={tab === 'iframe' ? 8 : 13}
              className="w-full border border-hairline bg-ink p-4 font-mono text-xs leading-relaxed text-paper/95 select-all"
            />
            {offlineError && <p className="text-xs text-crimson">{offlineError}</p>}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-paper px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={handleDownloadOfflineHtml}
            disabled={packagingOffline}
            className="inline-flex items-center gap-2 border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-stone-wash disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {packagingOffline ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {packagingOffline ? 'Bundling images...' : 'Download Offline HTML File'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 bg-crimson px-5 py-2 text-xs font-medium text-surface hover:bg-crimson-hover transition-colors whitespace-nowrap"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copied ? 'Code Copied' : `Copy ${tab === 'iframe' ? 'Iframe' : 'HTML'} Code`}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
