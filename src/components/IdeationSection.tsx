import { useState } from 'react';
import {
  ARTIST_STATEMENT,
  DIGITAL_ILLUSTRATION_DEF,
  FINAL_DRAFT,
  IDEATION_SKETCHES,
  REFERENCE_SHEETS,
  STUDENT_INFO,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import type { LightboxItem } from './LightboxModal';

interface IdeationSectionProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

export function IdeationSection({ onOpenLightbox }: IdeationSectionProps) {
  const [lang, setLang] = useState<'en' | 'bm'>('en');
  const def = DIGITAL_ILLUSTRATION_DEF[lang];

  return (
    <div id="journey" className="bg-surface">
      {/* Shared Language Switcher Header */}
      <div className="border-b border-hairline bg-paper/60">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
          <p className="font-mono text-xs text-ink-subtle tabular-nums">
            Page 04+ · Portfolio Contents (Items 01–09)
          </p>
          <div
            role="tablist"
            aria-label="Portfolio narrative language"
            className="inline-flex border border-hairline bg-surface p-0.5 no-print"
          >
            <button
              role="tab"
              type="button"
              aria-selected={lang === 'en'}
              onClick={() => setLang('en')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                lang === 'en' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
              }`}
            >
              English
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={lang === 'bm'}
              onClick={() => setLang('bm')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                lang === 'bm' ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Bahasa Melayu
            </button>
          </div>
        </div>
      </div>

      {/* 01. Definition of Digital Illustration */}
      <section
        aria-labelledby="def-heading"
        className="print-avoid-break border-b border-hairline bg-surface"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-crimson tabular-nums">01 · Foundation</p>
              <h2
                id="def-heading"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {def.heading}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <p className="max-w-[65ch] text-lg leading-[1.7] text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-crimson">
                {def.lead}
              </p>

              <div className="grid gap-8 border-t border-hairline pt-8 sm:grid-cols-2">
                {def.types.map((item) => (
                  <div key={item.index} className="space-y-2">
                    <p className="font-mono text-xs text-ink-subtle tabular-nums">
                      {item.index} / {item.subtitle}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-ink">{item.name}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Artist's Statement / Project Abstract */}
      <section
        aria-labelledby="statement-heading"
        className="print-avoid-break border-b border-hairline bg-paper"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-xs text-crimson tabular-nums">02 · Concept Brief</p>
              <h2
                id="statement-heading"
                className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                {lang === 'bm' ? 'Pernyataan Artis & Abstrak' : "Artist's Statement & Abstract"}
              </h2>
              <p className="text-sm text-ink-muted">
                Bridging two heroic philosophies—East and West—into one original character design.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <blockquote className="border-y border-hairline py-6 font-serif text-xl italic leading-[1.6] text-ink sm:text-[1.35rem]">
                “{lang === 'bm' ? ARTIST_STATEMENT.bm : ARTIST_STATEMENT.en}”
              </blockquote>

              <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {ARTIST_STATEMENT.dimensions.map((dim) => (
                  <div key={dim.label} className="border-b border-hairline pb-4">
                    <dt className="text-xs font-semibold text-ink">{dim.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-muted">{dim.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Reference Materials & Artist Inspiration */}
      <section
        aria-labelledby="references-heading"
        className="print-page border-b border-hairline bg-surface"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-crimson tabular-nums">03 · Visual Research</p>
              <h2
                id="references-heading"
                className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
              >
                Reference Materials &amp; Artist Inspiration
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                Source plates compiled in Assignment 1 spanning costume silhouettes, Taisho-era
                garments, weapons, character turnaround layout, and master digital illustrators.
              </p>
            </div>
            <a
              href={STUDENT_INFO.originalPdfs.assignment1}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-crimson underline underline-offset-4 hover:text-crimson-hover whitespace-nowrap no-print"
            >
              Open Assignment 1 PDF
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {REFERENCE_SHEETS.map((sheet) => (
              <figure key={sheet.id} className="flex flex-col print-avoid-break">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: sheet.title,
                      figure: `${sheet.figure} · ${sheet.sourceLabel}`,
                      src: sheet.image,
                      alt: sheet.title,
                      caption: sheet.notes.join(' '),
                      pdfUrl: STUDENT_INFO.originalPdfs.assignment1,
                      pdfLabel: 'Assignment 1 PDF',
                    })
                  }
                  className="group overflow-hidden border border-hairline bg-paper p-3 text-left transition-colors hover:border-ink/40"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                    <SafeImage
                      src={sheet.image}
                      alt={sheet.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
                <figcaption className="mt-3.5 space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-lg font-medium text-ink">{sheet.title}</h3>
                    <span className="font-mono text-xs text-ink-subtle whitespace-nowrap tabular-nums">
                      {sheet.figure}
                    </span>
                  </div>
                  <p className="text-xs text-ink-subtle">{sheet.sourceLabel}</p>
                  <ul className="space-y-1 text-sm leading-relaxed text-ink-muted">
                    {sheet.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Sketches & Drawings of Ideation */}
      <section
        aria-labelledby="sketches-heading"
        className="print-page border-b border-hairline bg-paper"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="mb-10 space-y-1.5">
            <p className="font-mono text-xs text-crimson tabular-nums">04 · Ideation Sketches</p>
            <h2
              id="sketches-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
            >
              Thumbnail Explorations &amp; Costume Studies
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
              Five original pencil explorations testing mask silhouettes, haori-to-harness
              transitions, weapon placement, and dynamic motion poses before selecting the final
              direction.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {IDEATION_SKETCHES.map((sketch, idx) => (
              <figure
                key={sketch.id}
                className={`flex flex-col print-avoid-break ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: sketch.title,
                      figure: `${sketch.figure} · ${sketch.stage}`,
                      src: sketch.image,
                      alt: sketch.title,
                      caption: sketch.caption,
                      pdfUrl: STUDENT_INFO.originalPdfs.assignment1,
                      pdfLabel: 'Assignment 1 PDF',
                    })
                  }
                  className="group overflow-hidden border border-hairline bg-surface p-3 text-left transition-colors hover:border-ink/40"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-wash/40">
                    <SafeImage
                      src={sketch.image}
                      alt={sketch.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <figcaption className="mt-3 space-y-1">
                  <p className="font-mono text-xs text-ink-subtle tabular-nums">
                    {sketch.figure} · {sketch.stage}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-ink">{sketch.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{sketch.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Final Draft of Illustration Idea */}
      <section
        aria-labelledby="draft-heading"
        className="print-avoid-break border-b border-hairline bg-surface"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: FINAL_DRAFT.title,
                    figure: `${FINAL_DRAFT.figure} · ${FINAL_DRAFT.sourceLabel}`,
                    src: FINAL_DRAFT.image,
                    alt: 'Final pencil draft of Tanjiro x Captain America tactical concept',
                    caption: FINAL_DRAFT.summary,
                    pdfUrl: STUDENT_INFO.originalPdfs.assignment1,
                    pdfLabel: 'Assignment 1 PDF',
                  })
                }
                className="group block w-full border border-hairline bg-paper p-4 transition-colors hover:border-ink/40"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-stone-wash/30">
                  <SafeImage
                    src={FINAL_DRAFT.image}
                    alt="Final pencil draft of Tanjiro x Captain America tactical concept"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 flex items-center justify-between text-xs text-ink-subtle">
                  <span className="font-serif italic">{FINAL_DRAFT.figure} — Final Draft</span>
                  <span className="group-hover:text-crimson transition-colors">Expand</span>
                </p>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs text-crimson tabular-nums">
                  05 · Selected Direction · {FINAL_DRAFT.sourceLabel}
                </p>
                <h2
                  id="draft-heading"
                  className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl"
                >
                  {FINAL_DRAFT.title}
                </h2>
              </div>

              <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
                {FINAL_DRAFT.summary}
              </p>

              <div className="border-t border-hairline pt-6">
                <h3 className="text-xs font-semibold text-ink">
                  Key Design Decisions Carried Forward
                </h3>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                  {FINAL_DRAFT.decisions.map((decision, i) => (
                    <li key={decision} className="flex gap-3">
                      <span className="font-mono text-xs text-crimson tabular-nums pt-0.5">
                        0{i + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
