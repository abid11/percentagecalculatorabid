export type CalculatorMode =
  | 'percent-of'
  | 'what-percent'
  | 'percent-change'
  | 'percent-difference'
  | 'adjust-by-percent';

export type AdjustDirection = 'increase' | 'decrease';

export interface ModeMeta {
  id: CalculatorMode;
  shortLabel: string;
  label: string;
  description: string;
  formulaText: string;
  inputXLabel: string;
  inputYLabel: string;
  inputXUnit?: string;
  inputYUnit?: string;
  defaultX: string;
  defaultY: string;
}

export interface PresetChip {
  label: string;
  x: string;
  y: string;
  direction?: AdjustDirection;
}

export interface CalculationStep {
  title: string;
  expression: string;
}

export interface VisualBarData {
  kind: 'part-of-whole' | 'change' | 'difference' | 'adjust';
  primaryValue: number;
  secondaryValue: number;
  percentValue: number;
  primaryLabel: string;
  secondaryLabel: string;
  badgeText: string;
  tone: 'neutral' | 'positive' | 'negative';
  caption: string;
}

export interface CalculationOutput {
  valid: true;
  headlineValue: string;
  headlineSuffix?: string;
  summaryText: string;
  copyText: string;
  formulaTemplate: string;
  formulaSubstituted: string;
  steps: CalculationStep[];
  visual: VisualBarData;
  directionLabel?: string;
  tone: 'neutral' | 'positive' | 'negative';
}

export interface CalculationError {
  valid: false;
  errorTitle: string;
  errorMessage: string;
}

export type CalculationResult = CalculationOutput | CalculationError;

export interface HistoryEntry {
  id: string;
  timestamp: number;
  mode: CalculatorMode;
  x: string;
  y: string;
  direction?: AdjustDirection;
  summaryText: string;
  headlineValue: string;
}

export const HISTORY_STORAGE_KEY = 'percentage_calculator_history_v1';
export const MAX_HISTORY_ITEMS = 12;

export const CALCULATOR_MODES: ModeMeta[] = [
  {
    id: 'percent-of',
    shortLabel: 'X% of Y',
    label: 'What is X% of Y?',
    description: 'Find the portion represented by a given percentage of a number.',
    formulaText: 'Result = (X ÷ 100) × Y',
    inputXLabel: 'Percentage (X)',
    inputYLabel: 'Of number (Y)',
    inputXUnit: '%',
    defaultX: '15',
    defaultY: '200',
  },
  {
    id: 'what-percent',
    shortLabel: 'X of Y in %',
    label: 'X is what % of Y?',
    description: 'Express a part as a percentage of a whole reference value.',
    formulaText: 'Percentage = (X ÷ Y) × 100',
    inputXLabel: 'Part value (X)',
    inputYLabel: 'Whole value (Y)',
    defaultX: '30',
    defaultY: '200',
  },
  {
    id: 'percent-change',
    shortLabel: '% Change',
    label: 'Percentage increase or decrease from X to Y',
    description: 'Measure relative growth or decline from a starting value to an ending value.',
    formulaText: 'Change (%) = ((Y − X) ÷ |X|) × 100',
    inputXLabel: 'Original value (X)',
    inputYLabel: 'New value (Y)',
    defaultX: '50',
    defaultY: '75',
  },
  {
    id: 'percent-difference',
    shortLabel: '% Difference',
    label: 'Percentage difference between X and Y',
    description: 'Compare two independent values symmetrically relative to their average.',
    formulaText: 'Difference (%) = (|X − Y| ÷ ((X + Y) ÷ 2)) × 100',
    inputXLabel: 'First value (X)',
    inputYLabel: 'Second value (Y)',
    defaultX: '80',
    defaultY: '100',
  },
  {
    id: 'adjust-by-percent',
    shortLabel: 'Adjust by %',
    label: 'Increase or decrease Y by X%',
    description: 'Apply a markup, tax, tip, or discount directly to a starting number.',
    formulaText: 'New value = Y × (1 ± X ÷ 100)',
    inputXLabel: 'Percentage (X)',
    inputYLabel: 'Starting value (Y)',
    inputXUnit: '%',
    defaultX: '20',
    defaultY: '150',
  },
];

export const MODE_PRESETS: Record<CalculatorMode, PresetChip[]> = {
  'percent-of': [
    { label: '15% of 200', x: '15', y: '200' },
    { label: '20% tip on 85', x: '20', y: '85' },
    { label: '7.5% tax on 120', x: '7.5', y: '120' },
    { label: '25% of 480', x: '25', y: '480' },
  ],
  'what-percent': [
    { label: '30 of 200', x: '30', y: '200' },
    { label: '45 of 60', x: '45', y: '60' },
    { label: '18 of 90', x: '18', y: '90' },
    { label: '125 of 100', x: '125', y: '100' },
  ],
  'percent-change': [
    { label: '50 → 75', x: '50', y: '75' },
    { label: '120 → 90', x: '120', y: '90' },
    { label: '250 → 312.5', x: '250', y: '312.5' },
    { label: '80 → 64', x: '80', y: '64' },
  ],
  'percent-difference': [
    { label: '80 vs 100', x: '80', y: '100' },
    { label: '45 vs 55', x: '45', y: '55' },
    { label: '120 vs 150', x: '120', y: '150' },
    { label: '12 vs 18', x: '12', y: '18' },
  ],
  'adjust-by-percent': [
    { label: '200 + 15%', x: '15', y: '200', direction: 'increase' },
    { label: '80 − 25%', x: '25', y: '80', direction: 'decrease' },
    { label: '150 + 8%', x: '8', y: '150', direction: 'increase' },
    { label: '240 − 30%', x: '30', y: '240', direction: 'decrease' },
  ],
};

/**
 * Formats numbers cleanly without floating-point noise (e.g. 29.999999999999996 -> 30).
 */
export function formatNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Object.is(value, -0)) value = 0;

  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const cleaned = Object.is(rounded, -0) ? 0 : rounded;

  if (Math.abs(cleaned) >= 1e12 || (Math.abs(cleaned) > 0 && Math.abs(cleaned) < 1e-6)) {
    return cleaned.toExponential(4).replace(/\.?0+e/, 'e');
  }

  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(cleaned);
}

export function formatRawNumber(value: number, maxDecimals = 6): string {
  if (!Number.isFinite(value)) return '—';
  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const cleaned = Object.is(rounded, -0) ? 0 : rounded;
  return String(cleaned);
}

export function parseInputNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(/,/g, '');
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return num;
}

export function getModeMeta(mode: CalculatorMode): ModeMeta {
  return CALCULATOR_MODES.find((m) => m.id === mode) ?? CALCULATOR_MODES[0];
}

export function calculatePercentage(
  mode: CalculatorMode,
  rawX: string,
  rawY: string,
  direction: AdjustDirection = 'increase'
): CalculationResult {
  const x = parseInputNumber(rawX);
  const y = parseInputNumber(rawY);

  if (rawX.trim() === '' || rawY.trim() === '') {
    return {
      valid: false,
      errorTitle: 'Enter both numbers',
      errorMessage: 'Please type a value in both input fields to see the result and step-by-step working.',
    };
  }

  if (x === null || y === null) {
    return {
      valid: false,
      errorTitle: 'Invalid number format',
      errorMessage: 'Use standard numbers (decimals and negative values are allowed). Remove any symbols like % or $.',
    };
  }

  switch (mode) {
    case 'percent-of': {
      const decimal = x / 100;
      const result = decimal * y;
      const xStr = formatNumber(x);
      const yStr = formatNumber(y);
      const resStr = formatNumber(result);
      const decStr = formatRawNumber(decimal);
      const pctMagnitude = y === 0 ? 0 : Math.abs((result / y) * 100);

      return {
        valid: true,
        headlineValue: resStr,
        summaryText: `${xStr}% of ${yStr} = ${resStr}`,
        copyText: `${xStr}% of ${yStr} = ${resStr}`,
        formulaTemplate: 'Result = (X ÷ 100) × Y',
        formulaSubstituted: `(${xStr} ÷ 100) × ${yStr} = ${resStr}`,
        steps: [
          {
            title: 'Convert the percentage to a decimal',
            expression: `${xStr}% ÷ 100 = ${decStr}`,
          },
          {
            title: 'Multiply the decimal by the total number',
            expression: `${decStr} × ${yStr} = ${resStr}`,
          },
        ],
        visual: {
          kind: 'part-of-whole',
          primaryValue: result,
          secondaryValue: y,
          percentValue: pctMagnitude,
          primaryLabel: `Portion (${xStr}%)`,
          secondaryLabel: `Whole (${yStr})`,
          badgeText: `${xStr}% of whole`,
          tone: 'neutral',
          caption:
            y === 0
              ? 'Any percentage of 0 is always 0.'
              : `${resStr} represents ${xStr}% of the base amount ${yStr}.`,
        },
        tone: 'neutral',
      };
    }

    case 'what-percent': {
      if (y === 0) {
        return {
          valid: false,
          errorTitle: 'Cannot divide by zero',
          errorMessage:
            'The whole value (Y) cannot be 0 because dividing by zero is undefined. Enter a non-zero number for Y.',
        };
      }
      const ratio = x / y;
      const percent = ratio * 100;
      const xStr = formatNumber(x);
      const yStr = formatNumber(y);
      const ratioStr = formatRawNumber(ratio, 6);
      const pctStr = formatNumber(percent);

      return {
        valid: true,
        headlineValue: `${pctStr}%`,
        summaryText: `${xStr} is ${pctStr}% of ${yStr}`,
        copyText: `${xStr} is ${pctStr}% of ${yStr}`,
        formulaTemplate: 'Percentage = (X ÷ Y) × 100',
        formulaSubstituted: `(${xStr} ÷ ${yStr}) × 100 = ${pctStr}%`,
        steps: [
          {
            title: 'Divide the part (X) by the whole (Y)',
            expression: `${xStr} ÷ ${yStr} = ${ratioStr}`,
          },
          {
            title: 'Multiply by 100 to convert to a percentage',
            expression: `${ratioStr} × 100 = ${pctStr}%`,
          },
        ],
        visual: {
          kind: 'part-of-whole',
          primaryValue: x,
          secondaryValue: y,
          percentValue: Math.abs(percent),
          primaryLabel: `Part (${xStr})`,
          secondaryLabel: `Whole (${yStr})`,
          badgeText: `${pctStr}%`,
          tone: percent < 0 ? 'negative' : 'neutral',
          caption:
            Math.abs(percent) > 100
              ? `${xStr} exceeds the whole (${yStr}), so the bar is capped at 100% visually.`
              : `${xStr} makes up ${pctStr}% of ${yStr}.`,
        },
        tone: percent < 0 ? 'negative' : 'neutral',
      };
    }

    case 'percent-change': {
      if (x === 0) {
        return {
          valid: false,
          errorTitle: 'Cannot calculate change from zero',
          errorMessage:
            'Percentage change divides by the original value (X). When X is 0, division by zero is undefined. Try reporting the absolute change of ' +
            formatNumber(y - x) +
            ' instead.',
        };
      }
      const diff = y - x;
      const pct = (diff / Math.abs(x)) * 100;
      const xStr = formatNumber(x);
      const yStr = formatNumber(y);
      const diffStr = formatNumber(diff);
      const pctAbsStr = formatNumber(Math.abs(pct));
      const sign = pct > 0 ? '+' : pct < 0 ? '−' : '';
      const directionLabel = pct > 0 ? 'Increase' : pct < 0 ? 'Decrease' : 'No change';
      const tone: 'positive' | 'negative' | 'neutral' =
        pct > 0 ? 'positive' : pct < 0 ? 'negative' : 'neutral';

      return {
        valid: true,
        headlineValue: `${sign}${pctAbsStr}%`,
        directionLabel,
        summaryText: `${xStr} to ${yStr} = ${sign}${pctAbsStr}% (${directionLabel.toLowerCase()})`,
        copyText: `${xStr} to ${yStr} is a ${sign}${pctAbsStr}% ${directionLabel.toLowerCase()} (change of ${diff >= 0 ? '+' : ''}${diffStr})`,
        formulaTemplate: 'Change (%) = ((Y − X) ÷ |X|) × 100',
        formulaSubstituted: `((${yStr} − ${xStr}) ÷ |${xStr}|) × 100 = ${sign}${pctAbsStr}%`,
        steps: [
          {
            title: 'Subtract the original value from the new value',
            expression: `${yStr} − ${xStr} = ${diffStr}`,
          },
          {
            title: 'Divide the difference by the absolute original value',
            expression: `${diffStr} ÷ ${formatNumber(Math.abs(x))} = ${formatRawNumber(diff / Math.abs(x), 6)}`,
          },
          {
            title: 'Multiply by 100 to express as a percentage',
            expression: `${formatRawNumber(diff / Math.abs(x), 6)} × 100 = ${sign}${pctAbsStr}%`,
          },
        ],
        visual: {
          kind: 'change',
          primaryValue: x,
          secondaryValue: y,
          percentValue: Math.abs(pct),
          primaryLabel: `Original (${xStr})`,
          secondaryLabel: `New (${yStr})`,
          badgeText: `${sign}${pctAbsStr}% ${directionLabel}`,
          tone,
          caption:
            diff === 0
              ? 'Both values are identical, so the change is 0%.'
              : `Moved from ${xStr} to ${yStr}: an absolute shift of ${diff > 0 ? '+' : ''}${diffStr} (${sign}${pctAbsStr}%).`,
        },
        tone,
      };
    }

    case 'percent-difference': {
      const avg = (x + y) / 2;
      if (avg === 0) {
        return {
          valid: false,
          errorTitle: 'Average of both values is zero',
          errorMessage:
            'The percentage difference formula divides by the average of X and Y. When (X + Y) ÷ 2 equals 0, division by zero occurs. Enter two values whose sum is not zero.',
        };
      }
      if ((x < 0 && y > 0) || (x > 0 && y < 0)) {
        return {
          valid: false,
          errorTitle: 'Values have opposite signs',
          errorMessage:
            'Standard percentage difference compares two non-negative quantities of the same kind. With opposite signs, the average shrinks toward zero and distorts the result. Try Percentage Change instead.',
        };
      }
      const absDiff = Math.abs(x - y);
      const absAvg = Math.abs(avg);
      const pct = (absDiff / absAvg) * 100;
      const xStr = formatNumber(x);
      const yStr = formatNumber(y);
      const diffStr = formatNumber(absDiff);
      const avgStr = formatNumber(absAvg);
      const pctStr = formatNumber(pct);

      return {
        valid: true,
        headlineValue: `${pctStr}%`,
        directionLabel: 'Symmetric difference',
        summaryText: `Difference between ${xStr} and ${yStr} = ${pctStr}%`,
        copyText: `Percentage difference between ${xStr} and ${yStr} = ${pctStr}% (gap: ${diffStr}, average: ${avgStr})`,
        formulaTemplate: 'Difference (%) = (|X − Y| ÷ ((X + Y) ÷ 2)) × 100',
        formulaSubstituted: `(|${xStr} − ${yStr}| ÷ ${avgStr}) × 100 = ${pctStr}%`,
        steps: [
          {
            title: 'Find the absolute difference between the two values',
            expression: `|${xStr} − ${yStr}| = ${diffStr}`,
          },
          {
            title: 'Find the average (midpoint) of both values',
            expression: `(|${xStr}| + |${yStr}|) ÷ 2 = ${avgStr}`,
          },
          {
            title: 'Divide the difference by the average and multiply by 100',
            expression: `(${diffStr} ÷ ${avgStr}) × 100 = ${pctStr}%`,
          },
        ],
        visual: {
          kind: 'difference',
          primaryValue: x,
          secondaryValue: y,
          percentValue: pct,
          primaryLabel: `Value X (${xStr})`,
          secondaryLabel: `Value Y (${yStr})`,
          badgeText: `${pctStr}% apart`,
          tone: 'neutral',
          caption: `The order of ${xStr} and ${yStr} does not affect the answer because both are compared against their midpoint (${avgStr}).`,
        },
        tone: 'neutral',
      };
    }

    case 'adjust-by-percent': {
      const amount = (x / 100) * y;
      const isIncrease = direction === 'increase';
      const result = isIncrease ? y + amount : y - amount;
      const multiplier = isIncrease ? 1 + x / 100 : 1 - x / 100;
      const xStr = formatNumber(x);
      const yStr = formatNumber(y);
      const amtStr = formatNumber(Math.abs(amount));
      const resStr = formatNumber(result);
      const multStr = formatRawNumber(multiplier, 6);
      const verb = isIncrease ? 'Increase' : 'Decrease';
      const op = isIncrease ? '+' : '−';
      const tone: 'positive' | 'negative' = isIncrease ? 'positive' : 'negative';

      return {
        valid: true,
        headlineValue: resStr,
        directionLabel: `${verb} by ${xStr}% (${op}${amtStr})`,
        summaryText: `${yStr} ${op} ${xStr}% = ${resStr}`,
        copyText: `${verb} ${yStr} by ${xStr}% = ${resStr} (${op}${amtStr})`,
        formulaTemplate: isIncrease
          ? 'New value = Y × (1 + X ÷ 100)'
          : 'New value = Y × (1 − X ÷ 100)',
        formulaSubstituted: `${yStr} × ${multStr} = ${resStr}`,
        steps: [
          {
            title: `Calculate ${xStr}% of ${yStr}`,
            expression: `(${xStr} ÷ 100) × ${yStr} = ${formatNumber(amount)}`,
          },
          {
            title: isIncrease
              ? 'Add that amount to the starting value'
              : 'Subtract that amount from the starting value',
            expression: `${yStr} ${op} ${formatNumber(amount)} = ${resStr}`,
          },
          {
            title: 'Shortcut using a single multiplier',
            expression: `${yStr} × ${multStr} = ${resStr}`,
          },
        ],
        visual: {
          kind: 'adjust',
          primaryValue: y,
          secondaryValue: result,
          percentValue: Math.abs(x),
          primaryLabel: `Start (${yStr})`,
          secondaryLabel: `Result (${resStr})`,
          badgeText: `${op}${xStr}% (${op}${amtStr})`,
          tone,
          caption: isIncrease
            ? `Adding ${xStr}% increases ${yStr} by ${formatNumber(amount)} to ${resStr}.`
            : `Subtracting ${xStr}% reduces ${yStr} by ${formatNumber(amount)} to ${resStr}.`,
        },
        tone,
      };
    }
  }
}

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_HISTORY_ITEMS)));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}
