export interface RubricBand {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;
  labelBm: string;
  min: number;
  max: number;
  rangeLabel: string;
  description: string;
}

export interface RubricCriterion {
  id: 'lineArt' | 'colouring';
  title: string;
  weightage: number;
  maxScale: number;
  bands: RubricBand[];
}

export interface PresentationCriterion {
  id: string;
  clo: string;
  item: string;
  itemBm: string;
  focus: string;
  maxScale: number;
  weightage: number;
}

export interface ScoringBreakdown {
  total: number;
  max: number;
  percentage: number;
  gradeBand: string;
  complete: boolean;
}

export interface FinalPresentationScores {
  definition: number | null;
  statement: number | null;
  process: number | null;
  visualLanguage: number | null;
  technology: number | null;
  portfolioQuality: number | null;
}

export function getRubricLevel(score: number, maxScale = 15): 1 | 2 | 3 | 4 | 5 {
  if (maxScale <= 0) return 1;
  const clamped = Math.max(0, Math.min(maxScale, score));
  const ratio = clamped / maxScale;
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.4) return 2;
  if (ratio <= 0.6) return 3;
  if (ratio <= 0.8) return 4;
  return 5;
}

export function getGradeLabel(percentage: number): string {
  if (percentage >= 85) return 'Very Good / Sangat Baik';
  if (percentage >= 65) return 'Good / Baik';
  if (percentage >= 45) return 'Satisfactory / Memuaskan';
  if (percentage >= 25) return 'Poor / Lemah';
  return 'Very Poor / Sangat Lemah';
}

export function clampScore(value: number, maxScale: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(maxScale, Math.round(value * 10) / 10));
}

export function calculateAssignment2Total(
  lineArt: number | null,
  colouring: number | null,
): ScoringBreakdown {
  const max = 30;
  const validLine = lineArt !== null ? clampScore(lineArt, 15) : 0;
  const validColour = colouring !== null ? clampScore(colouring, 15) : 0;
  const total = Math.round((validLine + validColour) * 10) / 10;
  const percentage = Math.round((total / max) * 100);
  return {
    total,
    max,
    percentage,
    gradeBand: lineArt !== null && colouring !== null ? getGradeLabel(percentage) : 'Incomplete',
    complete: lineArt !== null && colouring !== null,
  };
}

export function calculateWeightedTotal(
  values: Record<string, number | null>,
  criteria: Pick<PresentationCriterion, 'id' | 'maxScale' | 'weightage'>[],
): ScoringBreakdown {
  let total = 0;
  let max = 0;
  let complete = true;

  for (const criterion of criteria) {
    max += criterion.maxScale * criterion.weightage;
    const raw = values[criterion.id];
    if (raw === null || raw === undefined || Number.isNaN(raw)) {
      complete = false;
    } else {
      total += clampScore(raw, criterion.maxScale) * criterion.weightage;
    }
  }

  const roundedTotal = Math.round(total * 10) / 10;
  const roundedMax = Math.round(max * 10) / 10;
  const percentage = roundedMax > 0 ? Math.round((roundedTotal / roundedMax) * 100) : 0;

  return {
    total: roundedTotal,
    max: roundedMax,
    percentage,
    gradeBand: complete && roundedMax > 0 ? getGradeLabel(percentage) : 'Incomplete',
    complete,
  };
}

export function sanitizeExternalUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatElapsedTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getVideoPacingStatus(elapsedSeconds: number): {
  label: string;
  tone: 'under' | 'target' | 'over';
} {
  if (elapsedSeconds < 300) {
    return { label: 'Under target (aim for 5:00–7:00)', tone: 'under' };
  }
  if (elapsedSeconds <= 420) {
    return { label: 'On target (5:00–7:00 window)', tone: 'target' };
  }
  return { label: 'Over 7:00 video limit', tone: 'over' };
}

export function isValidImageDataUrl(value: string): boolean {
  return /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value);
}
