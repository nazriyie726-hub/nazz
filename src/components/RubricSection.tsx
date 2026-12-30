import { FileText } from 'lucide-react';
import { ASSIGNMENT_2_RUBRIC, STUDENT_INFO } from '../data/portfolioData';
import { getRubricLevel } from '../utils/scoring';
import type { LightboxItem } from './LightboxModal';

interface RubricSectionProps {
  selectedScores: { lineArt: number | null; colouring: number | null };
  onSelectBand: (criterion: 'lineArt' | 'colouring', defaultScore: number) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

const BAND_HEADERS = [
  { level: 1, en: 'Very Poor', bm: 'Sangat Lemah (1)' },
  { level: 2, en: 'Poor', bm: 'Lemah (2)' },
  { level: 3, en: 'Satisfactory', bm: 'Memuaskan (3)' },
  { level: 4, en: 'Good', bm: 'Baik (4)' },
  { level: 5, en: 'Very Good', bm: 'Sangat Baik (5)' },
];

export function RubricSection({
  selectedScores,
  onSelectBand,
  onOpenLightbox,
}: RubricSectionProps) {
  return (
    <section
      id="rubric"
      aria-labelledby="rubric-heading"
      className="print-page border-b border-hairline bg-surface"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-16">
        <div className="mb-8 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-ink-subtle tabular-nums">
              Page 02 · Evaluation Reference
            </p>
            <h2
              id="rubric-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem]"
            >
              Assignment 2 Rubric — Line Art &amp; Colour Schemes (30%)
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
              Official CMT3222 FTKW rubric reproduced from Assignment 2. Lecturers may select a
              performance tier below to highlight and transfer its midpoint score to the Scoring
              Form.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                title: 'Original Assignment 2 Rubric Scan',
                figure: 'Assignment 2 PDF · Page 2',
                src: '/assets/portfolio/a2-rubric-orig.jpg',
                alt: 'Original Assignment 2 Line Art and Colour Schemes Rubric page',
                caption: 'Source document reproduced above as an interactive accessible table.',
                pdfUrl: STUDENT_INFO.originalPdfs.assignment2,
                pdfLabel: 'Assignment 2 PDF',
              })
            }
            className="inline-flex shrink-0 items-center gap-2 border border-hairline bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap no-print"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Original Sheet</span>
          </button>
        </div>

        {/* Accessible Scrollable Rubric Table */}
        <div className="overflow-x-auto border border-hairline print-avoid-break">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-stone-wash border-b border-hairline">
                <th scope="col" className="w-48 p-4 font-semibold text-ink align-top">
                  Item / Skala
                  <span className="mt-0.5 block text-xs font-normal text-ink-subtle">
                    (Criterion / Scale)
                  </span>
                </th>
                {BAND_HEADERS.map((col) => (
                  <th
                    key={col.level}
                    scope="col"
                    className="border-l border-hairline p-4 font-semibold text-ink align-top"
                  >
                    {col.en}
                    <span className="mt-0.5 block text-xs font-normal text-ink-subtle">
                      {col.bm}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {ASSIGNMENT_2_RUBRIC.map((criterion) => {
                const currentScore = selectedScores[criterion.id];
                const activeLevel =
                  currentScore !== null ? getRubricLevel(currentScore, criterion.maxScale) : null;

                return (
                  <tr key={criterion.id}>
                    <th scope="row" className="bg-paper p-4 align-top font-semibold text-ink">
                      <span>{criterion.title}</span>
                      <span className="mt-2 block font-mono text-xs font-normal text-ink-subtle tabular-nums">
                        Max: {criterion.maxScale} marks
                      </span>
                      {currentScore !== null && (
                        <span className="mt-1 block font-mono text-xs font-medium text-crimson tabular-nums">
                          Selected: {currentScore} / {criterion.maxScale}
                        </span>
                      )}
                    </th>

                    {criterion.bands.map((band) => {
                      const isActive = activeLevel === band.level;
                      return (
                        <td
                          key={band.level}
                          className={`border-l border-hairline p-0 align-top transition-colors ${
                            isActive ? 'bg-crimson/[0.06]' : 'bg-surface'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onSelectBand(criterion.id, band.max - 1)}
                            aria-pressed={isActive}
                            className={`flex h-full min-h-[140px] w-full flex-col justify-start gap-2 p-4 text-left transition-colors hover:bg-stone-wash/70 ${
                              isActive ? 'ring-1 ring-inset ring-crimson' : ''
                            }`}
                          >
                            <span
                              className={`font-mono text-xs font-medium tabular-nums ${
                                isActive ? 'text-crimson' : 'text-ink-subtle'
                              }`}
                            >
                              {band.rangeLabel} marks{isActive ? ' · Selected' : ''}
                            </span>
                            <span className="text-xs leading-relaxed text-ink-muted">
                              {band.description}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-ink-subtle">
          Note: Selecting a band updates the Assignment 2 Scoring Form tab on Page 03 for quick
          verification during FTKW evaluation.
        </p>
      </div>
    </section>
  );
}
