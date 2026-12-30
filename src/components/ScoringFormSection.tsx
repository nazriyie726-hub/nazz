import { useState } from 'react';
import { FileText, Printer, RotateCcw } from 'lucide-react';
import { FINAL_PRESENTATION_CRITERIA, STUDENT_INFO } from '../data/portfolioData';
import {
  calculateAssignment2Total,
  calculateWeightedTotal,
  clampScore,
} from '../utils/scoring';
import type { LightboxItem } from './LightboxModal';

export interface ScoringState {
  examinerName: string;
  examDate: string;
  comments: string;
  a2Scores: { lineArt: number | null; colouring: number | null };
  p4Scores: Record<string, number | null>;
}

interface ScoringFormSectionProps {
  scoring: ScoringState;
  onChange: (next: ScoringState) => void;
  onReset: () => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

export function ScoringFormSection({
  scoring,
  onChange,
  onReset,
  onOpenLightbox,
}: ScoringFormSectionProps) {
  const [activeTab, setActiveTab] = useState<'p4' | 'a2'>('p4');

  const p4Breakdown = calculateWeightedTotal(scoring.p4Scores, FINAL_PRESENTATION_CRITERIA);
  const a2Breakdown = calculateAssignment2Total(
    scoring.a2Scores.lineArt,
    scoring.a2Scores.colouring,
  );

  const handleP4ScoreChange = (id: string, maxScale: number, raw: string) => {
    const nextVal = raw.trim() === '' ? null : clampScore(Number(raw), maxScale);
    onChange({
      ...scoring,
      p4Scores: { ...scoring.p4Scores, [id]: nextVal },
    });
  };

  const handleA2ScoreChange = (field: 'lineArt' | 'colouring', raw: string) => {
    const nextVal = raw.trim() === '' ? null : clampScore(Number(raw), 15);
    onChange({
      ...scoring,
      a2Scores: { ...scoring.a2Scores, [field]: nextVal },
    });
  };

  return (
    <section
      id="scoring"
      aria-labelledby="scoring-heading"
      className="print-page border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-16">
        <div className="mb-8 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-ink-subtle tabular-nums">
              Page 03 · FTKW Examiner Sheet
            </p>
            <h2
              id="scoring-heading"
              className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-[2.15rem]"
            >
              Scoring Form for Final Presentation (30%)
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
              Borang Pemarkahan for evaluating both the 5–7 minute video presentation and the
              digital portfolio. Scores entered here are saved locally in your browser for printing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  title: 'Original Assignment 2 Scoring Form',
                  figure: 'Assignment 2 PDF · Page 3',
                  src: '/assets/portfolio/a2-score-orig.jpg',
                  alt: 'Original blank Assignment 2 scoring form',
                  caption: 'Official UMK scoring sheet format adapted below.',
                  pdfUrl: STUDENT_INFO.originalPdfs.assignment2,
                  pdfLabel: 'Assignment 2 PDF',
                })
              }
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink hover:bg-stone-wash transition-colors whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reference Sheet</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 border border-hairline bg-surface px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Marks</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 bg-ink px-3.5 py-2 text-xs font-medium text-surface hover:bg-crimson transition-colors whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Form</span>
            </button>
          </div>
        </div>

        {/* Interactive Form Switcher */}
        <div
          role="tablist"
          aria-label="Scoring form sheets"
          className="mb-6 flex flex-wrap gap-1 border border-hairline bg-surface p-1 sm:inline-flex no-print"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'p4'}
            onClick={() => setActiveTab('p4')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'p4'
                ? 'bg-ink text-surface'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Project 4 — Final Presentation (30%)
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'a2'}
            onClick={() => setActiveTab('a2')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              activeTab === 'a2'
                ? 'bg-ink text-surface'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Assignment 2 — Line &amp; Colour (30%)
          </button>
        </div>

        {/* Formal Sheet Container */}
        <div className="border border-hairline bg-surface p-6 sm:p-8 print-avoid-break">
          <dl className="mb-6 grid gap-x-8 gap-y-4 border-b border-hairline pb-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-ink-subtle">Nama Pelajar (Student Name)</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{STUDENT_INFO.name}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-subtle">No. Matrik (Matric No.)</dt>
              <dd className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                {STUDENT_INFO.matricNo}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-subtle">Nama Pensyarah (Lecturer Name)</dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">{STUDENT_INFO.lecturer}</dd>
            </div>
          </dl>

          {activeTab === 'p4' ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-stone-wash">
                    <th scope="col" className="w-20 p-3 text-xs font-semibold text-ink">
                      CLO
                    </th>
                    <th scope="col" className="p-3 text-xs font-semibold text-ink">
                      Item (Evaluation Criteria)
                    </th>
                    <th
                      scope="col"
                      className="w-20 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Scale
                    </th>
                    <th
                      scope="col"
                      className="w-24 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Weightage
                    </th>
                    <th
                      scope="col"
                      className="w-32 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Marks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {FINAL_PRESENTATION_CRITERIA.map((item) => (
                    <tr key={item.id}>
                      <td className="p-3 font-mono text-xs text-ink-subtle">{item.clo}</td>
                      <td className="p-3">
                        <p className="font-medium text-ink">{item.item}</p>
                        <p className="text-xs text-ink-subtle">{item.itemBm}</p>
                        <p className="mt-0.5 text-xs text-ink-muted">{item.focus}</p>
                      </td>
                      <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">
                        {item.maxScale}
                      </td>
                      <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">
                        {item.weightage}
                      </td>
                      <td className="p-3 text-right">
                        <label htmlFor={`score-${item.id}`} className="sr-only">
                          Marks for {item.item}
                        </label>
                        <input
                          id={`score-${item.id}`}
                          type="number"
                          min={0}
                          max={item.maxScale}
                          step={0.5}
                          value={scoring.p4Scores[item.id] ?? ''}
                          onChange={(e) =>
                            handleP4ScoreChange(item.id, item.maxScale, e.target.value)
                          }
                          placeholder="—"
                          className="w-20 border border-hairline bg-paper px-2.5 py-1.5 text-right font-mono text-sm text-ink tabular-nums focus:border-crimson"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-ink/20 bg-paper">
                    <td colSpan={4} className="p-4 text-right font-semibold text-ink">
                      Jumlah Markah (Total Mark) · {p4Breakdown.gradeBand}
                    </td>
                    <td
                      data-testid="p4-total-mark"
                      className="p-4 text-right font-mono text-lg font-semibold text-crimson tabular-nums"
                    >
                      {p4Breakdown.total} / {p4Breakdown.max}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline bg-stone-wash">
                    <th scope="col" className="w-20 p-3 text-xs font-semibold text-ink">
                      CLO
                    </th>
                    <th scope="col" className="p-3 text-xs font-semibold text-ink">
                      Item (Assignment 2)
                    </th>
                    <th
                      scope="col"
                      className="w-20 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Scale
                    </th>
                    <th
                      scope="col"
                      className="w-24 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Weightage
                    </th>
                    <th
                      scope="col"
                      className="w-32 p-3 text-right text-xs font-semibold text-ink"
                    >
                      Marks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  <tr>
                    <td className="p-3 font-mono text-xs text-ink-subtle">CLO 2</td>
                    <td className="p-3 font-medium text-ink">Technical skills in line art</td>
                    <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">15</td>
                    <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">1</td>
                    <td className="p-3 text-right">
                      <label htmlFor="score-a2-lineart" className="sr-only">
                        Marks for Technical skills in line art
                      </label>
                      <input
                        id="score-a2-lineart"
                        type="number"
                        min={0}
                        max={15}
                        step={0.5}
                        value={scoring.a2Scores.lineArt ?? ''}
                        onChange={(e) => handleA2ScoreChange('lineArt', e.target.value)}
                        placeholder="—"
                        className="w-20 border border-hairline bg-paper px-2.5 py-1.5 text-right font-mono text-sm text-ink tabular-nums focus:border-crimson"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-xs text-ink-subtle">CLO 2</td>
                    <td className="p-3 font-medium text-ink">Technical skills in colouring</td>
                    <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">15</td>
                    <td className="p-3 text-right font-mono text-sm text-ink tabular-nums">1</td>
                    <td className="p-3 text-right">
                      <label htmlFor="score-a2-colouring" className="sr-only">
                        Marks for Technical skills in colouring
                      </label>
                      <input
                        id="score-a2-colouring"
                        type="number"
                        min={0}
                        max={15}
                        step={0.5}
                        value={scoring.a2Scores.colouring ?? ''}
                        onChange={(e) => handleA2ScoreChange('colouring', e.target.value)}
                        placeholder="—"
                        className="w-20 border border-hairline bg-paper px-2.5 py-1.5 text-right font-mono text-sm text-ink tabular-nums focus:border-crimson"
                      />
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="border-t border-ink/20 bg-paper">
                    <td colSpan={4} className="p-4 text-right font-semibold text-ink">
                      Jumlah Markah (Total Mark) · {a2Breakdown.gradeBand}
                    </td>
                    <td
                      data-testid="a2-total-mark"
                      className="p-4 text-right font-mono text-lg font-semibold text-crimson tabular-nums"
                    >
                      {a2Breakdown.total} / {a2Breakdown.max}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}

          {/* Examiner Sign-Off */}
          <div className="mt-8 grid gap-6 border-t border-hairline pt-6 sm:grid-cols-3">
            <div>
              <label htmlFor="examiner-name" className="block text-xs text-ink-subtle">
                Penilai (Examiner Name)
              </label>
              <input
                id="examiner-name"
                type="text"
                value={scoring.examinerName}
                onChange={(e) => onChange({ ...scoring, examinerName: e.target.value })}
                placeholder="FTKW Lecturer Name"
                className="mt-1.5 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
              />
            </div>
            <div>
              <label htmlFor="exam-date" className="block text-xs text-ink-subtle">
                Tarikh (Date)
              </label>
              <input
                id="exam-date"
                type="date"
                value={scoring.examDate}
                onChange={(e) => onChange({ ...scoring, examDate: e.target.value })}
                className="mt-1.5 w-full border border-hairline bg-paper px-3 py-2 font-mono text-sm text-ink tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="examiner-comments" className="block text-xs text-ink-subtle">
                Catatan / Feedback
              </label>
              <input
                id="examiner-comments"
                type="text"
                value={scoring.comments}
                onChange={(e) => onChange({ ...scoring, comments: e.target.value })}
                placeholder="Brief evaluation remark"
                className="mt-1.5 w-full border border-hairline bg-paper px-3 py-2 text-sm text-ink"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
