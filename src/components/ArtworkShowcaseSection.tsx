import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  ASSIGNMENT_3_METADATA,
  COLOR_SCHEMES,
  REFLECTION,
  STUDENT_INFO,
  TECHNOLOGY_SKILLS,
  VISUAL_LANGUAGE_NOTES,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import type { LightboxItem } from './LightboxModal';

interface ArtworkShowcaseSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export function ArtworkShowcaseSection({ onOpenLightbox }: ArtworkShowcaseSectionProps) {
  const [selectedScheme, setSelectedScheme] = useState<'all' | 'lineart' | 'cool' | 'warm'>('all');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [reflectionLang, setReflectionLang] = useState<'en' | 'bm'>('en');

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <div id="artwork">
      {/* 07. Assignment 2 Final — Line Art & Two Colour Schemes */}
      <section
        aria-labelledby="a2-heading"
        className="print-page border-b border-hairline bg-surface"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="mb-8 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-crimson tabular-nums">
                07 · Assignment 2 Final
              </p>
              <h2
                id="a2-heading"
                className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                Clean Line Art &amp; Two Colour Schemes
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                Three final plates submitted for Assignment 2: uniform vector line work paired with
                contrasting Cool Analogous and Warm Triadic palettes documented with exact hex
                values.
              </p>
            </div>

            <a
              href={STUDENT_INFO.originalPdfs.assignment2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-crimson underline underline-offset-4 hover:text-crimson-hover whitespace-nowrap no-print"
            >
              <span>Assignment 2 PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Assignment 2 plate filter"
            className="mb-8 inline-flex flex-wrap border border-hairline bg-paper p-1 no-print"
          >
            {[
              { id: 'all', label: 'All Plates' },
              { id: 'lineart', label: 'Line Art' },
              { id: 'cool', label: 'Scheme 1 · Cool' },
              { id: 'warm', label: 'Scheme 2 · Warm' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selectedScheme === tab.id}
                onClick={() => setSelectedScheme(tab.id as typeof selectedScheme)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedScheme === tab.id
                    ? 'bg-ink text-surface'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Line Art Plate */}
          {(selectedScheme === 'all' || selectedScheme === 'lineart') && (
            <div className="mb-12 grid items-center gap-8 border-b border-hairline pb-12 lg:grid-cols-12 print-avoid-break">
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: 'Assignment 2 — Clean Vector Line Art',
                      figure: 'Assignment 2 · Page 4',
                      src: '/assets/portfolio/a2-lineart.png',
                      alt: 'Clean vector line art of Tanjiro x Captain America leaping pose',
                      caption:
                        'Dynamic airborne line work featuring winged star mask, Hanafuda earrings, X-harness, cargo trousers, round shield, and Nichirin sword.',
                      pdfUrl: STUDENT_INFO.originalPdfs.assignment2,
                      pdfLabel: 'Assignment 2 PDF',
                    })
                  }
                  className="group block w-full border border-hairline bg-white p-4 transition-colors hover:border-ink/40"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <SafeImage
                      src="/assets/portfolio/a2-lineart.png"
                      alt="Clean vector line art of Tanjiro x Captain America leaping pose"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="font-mono text-xs text-ink-subtle tabular-nums">
                  Plate 02.1 · Assignment 2 Page 4
                </p>
                <h3 className="font-serif text-2xl font-medium text-ink">
                  Clean Vector Line Art
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-ink-muted">
                  Constructed with crisp closed contour paths so every fabric crease, strap buckle,
                  earring edge, and shield ring remains razor-sharp for flat colour fills and high
                  resolution scaling.
                </p>
              </div>
            </div>
          )}

          {/* Colour Scheme Plates */}
          <div className="grid gap-12 lg:grid-cols-2">
            {COLOR_SCHEMES.filter(
              (s) => selectedScheme === 'all' || selectedScheme === s.id,
            ).map((scheme) => (
              <article
                key={scheme.id}
                className="flex flex-col space-y-5 print-avoid-break"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: scheme.title,
                      figure: scheme.theoryLabel,
                      src: scheme.fullSheetImage,
                      alt: `${scheme.title} with documented hex swatches`,
                      caption: scheme.description,
                      pdfUrl: STUDENT_INFO.originalPdfs.assignment2,
                      pdfLabel: 'Assignment 2 PDF',
                    })
                  }
                  className="group block w-full border border-hairline bg-white p-4 transition-colors hover:border-ink/40"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <SafeImage
                      src={scheme.fullSheetImage}
                      alt={`${scheme.title} illustration with swatch palette`}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>

                <div className="space-y-2">
                  <p className="font-mono text-xs text-ink-subtle">
                    {scheme.theoryLabel}
                    {scheme.chosenForFinal ? ' · Selected for Assignment 3' : ''}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-ink">{scheme.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{scheme.description}</p>
                </div>

                {/* Clickable Hex Swatch Grid */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-hairline pt-4 sm:grid-cols-2">
                  {scheme.swatches.map((swatch) => {
                    const isCopied = copiedHex === swatch.hex;
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => handleCopyHex(swatch.hex)}
                        className="group flex items-center gap-3 text-left transition-opacity hover:opacity-80"
                        aria-label={`Copy colour code ${swatch.hex} (${swatch.name})`}
                      >
                        <span
                          className="h-8 w-8 shrink-0 border border-ink/15"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1 font-mono text-xs font-medium text-ink tabular-nums">
                            {swatch.hex}
                            {isCopied ? (
                              <Check className="h-3 w-3 text-crimson" aria-hidden="true" />
                            ) : (
                              <Copy
                                className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60 no-print"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="block truncate text-[11px] text-ink-subtle">
                            {isCopied ? 'Copied' : swatch.role}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 08. Assignment 3 Final — Museum Accession Plate */}
      <section
        aria-labelledby="a3-heading"
        className="print-page border-b border-hairline bg-paper"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="mb-10 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-crimson tabular-nums">
                08 · Assignment 3 Final · Exhibition Plate
              </p>
              <h2
                id="a3-heading"
                className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                Final Rendered Digital Illustration
              </h2>
            </div>

            <a
              href={STUDENT_INFO.originalPdfs.assignment3}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-crimson underline underline-offset-4 hover:text-crimson-hover whitespace-nowrap no-print"
            >
              <span>Assignment 3 PDF</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 print-avoid-break">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: 'Assignment 3 — Final Rendered Artwork',
                    figure: 'Plate 03.1 · Assignment 3 PDF Page 1',
                    src: '/assets/portfolio/a3-final.png',
                    alt: 'Assignment 3 final cel-shaded illustration of Tanjiro x Captain America',
                    caption:
                      'Completed artwork applying Scheme 2 crimson, warm ivory, and gold palette with directional cel-shading, metallic highlights, and diagonal geometric speed panels.',
                    pdfUrl: STUDENT_INFO.originalPdfs.assignment3,
                    pdfLabel: 'Assignment 3 PDF',
                  })
                }
                className="group block w-full border border-hairline bg-white p-6 transition-colors hover:border-ink/40"
              >
                <SafeImage
                  src="/assets/portfolio/a3-final.png"
                  alt="Assignment 3 final cel-shaded illustration of Tanjiro x Captain America"
                  className="mx-auto max-h-[620px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            </div>

            <div className="lg:col-span-6 space-y-10">
              <dl className="divide-y divide-hairline border-y border-hairline">
                {ASSIGNMENT_3_METADATA.map((row) => (
                  <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-xs font-medium text-ink-subtle">{row.label}</dt>
                    <dd className="text-sm text-ink sm:col-span-2">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="space-y-4">
                <h3 className="font-serif text-xl font-medium text-ink">
                  Visual Language &amp; Literacy Used
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  {VISUAL_LANGUAGE_NOTES.map((note) => (
                    <div key={note.title} className="space-y-1">
                      <h4 className="text-sm font-semibold text-ink">{note.title}</h4>
                      <p className="text-sm leading-relaxed text-ink-muted">{note.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-hairline pt-6 space-y-4">
                <h3 className="font-serif text-xl font-medium text-ink">
                  Technology &amp; Digital Skills Applied
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  {TECHNOLOGY_SKILLS.map((skill) => (
                    <div key={skill.title} className="space-y-1">
                      <h4 className="text-sm font-semibold text-ink">{skill.title}</h4>
                      <p className="text-sm leading-relaxed text-ink-muted">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. Course Reflection */}
      <section
        id="reflection"
        aria-labelledby="reflection-heading"
        className="print-avoid-break bg-surface"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-mono text-xs text-crimson tabular-nums">
                09 · Student Reflection
              </p>
              <h2
                id="reflection-heading"
                className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {reflectionLang === 'bm' ? 'Refleksi Kursus' : 'Summary of the Course'}
              </h2>

              <div
                role="tablist"
                aria-label="Reflection language"
                className="inline-flex border border-hairline bg-paper p-0.5 no-print"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={reflectionLang === 'en'}
                  onClick={() => setReflectionLang('en')}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                    reflectionLang === 'en' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  English
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={reflectionLang === 'bm'}
                  onClick={() => setReflectionLang('bm')}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${
                    reflectionLang === 'bm' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Bahasa Melayu
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-10">
              <p className="max-w-[65ch] text-base leading-[1.8] text-ink sm:text-[1.0625rem]">
                {reflectionLang === 'bm' ? REFLECTION.bm : REFLECTION.en}
              </p>

              <div className="grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
                {REFLECTION.takeaways.map((item) => (
                  <div key={item.label} className="space-y-1.5">
                    <h3 className="text-xs font-semibold text-ink">{item.label}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-hairline pt-6 text-sm text-ink-muted">
                <p className="font-serif italic text-ink">
                  “Terima kasih kepada pensyarah dan barisan penilai FTKW atas bimbingan sepanjang
                  CMT3222 Ilustrasi Digital.”
                </p>
                <p className="mt-2 font-mono text-xs text-ink-subtle tabular-nums">
                  {STUDENT_INFO.name} · {STUDENT_INFO.matricNo} · {STUDENT_INFO.tutorialGroup}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
