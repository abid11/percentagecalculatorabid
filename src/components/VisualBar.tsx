import type { VisualBarData } from '../lib/calculator';
import { formatNumber } from '../lib/calculator';

interface VisualBarProps {
  visual: VisualBarData;
}

export function VisualBar({ visual }: VisualBarProps) {
  const accentBar =
    visual.tone === 'positive'
      ? 'bg-[#047857]'
      : visual.tone === 'negative'
        ? 'bg-[#B91C1C]'
        : 'bg-[#0F4C81]';

  const toneText =
    visual.tone === 'positive'
      ? 'text-[#047857]'
      : visual.tone === 'negative'
        ? 'text-[#B91C1C]'
        : 'text-[#0F4C81]';

  if (visual.kind === 'part-of-whole') {
    const clampedPct = Math.max(0, Math.min(100, visual.percentValue));
    const overflows = visual.percentValue > 100;

    return (
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-4 text-xs sm:text-sm">
          <span className="font-medium text-[#0F172A]">{visual.primaryLabel}</span>
          <span className={`font-mono font-semibold tabular-nums ${toneText}`}>{visual.badgeText}</span>
        </div>

        <div
          role="img"
          aria-label={`${visual.primaryLabel} compared to ${visual.secondaryLabel}: ${visual.badgeText}`}
          className="relative h-7 w-full overflow-hidden rounded-md bg-[#E9EEF4]"
        >
          <div
            className={`h-full rounded-md ${accentBar} transition-opacity duration-200`}
            style={{ width: `${clampedPct}%` }}
          />
          <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[11px] font-mono tabular-nums text-[#334155]">
            {overflows ? '100% scale (exceeds whole)' : visual.secondaryLabel}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#64748B] font-mono tabular-nums">
          <span>0</span>
          <span>50%</span>
          <span>100%</span>
        </div>

        <p className="text-xs leading-relaxed text-[#475569]">{visual.caption}</p>
      </div>
    );
  }

  // Dual comparison bar for change, difference, and adjust modes
  const val1 = Math.abs(visual.primaryValue);
  const val2 = Math.abs(visual.secondaryValue);
  const maxVal = Math.max(val1, val2, 1e-9);
  const width1 = Math.max(val1 === 0 ? 0 : 2, (val1 / maxVal) * 100);
  const width2 = Math.max(val2 === 0 ? 0 : 2, (val2 / maxVal) * 100);

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4 text-xs sm:text-sm">
        <span className="font-medium text-[#0F172A]">Visual Comparison</span>
        <span className={`font-mono font-semibold tabular-nums ${toneText}`}>{visual.badgeText}</span>
      </div>

      <div
        role="img"
        aria-label={`${visual.primaryLabel} versus ${visual.secondaryLabel}: ${visual.badgeText}`}
        className="space-y-2.5"
      >
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-[#475569]">
            <span>{visual.primaryLabel}</span>
            <span className="font-mono tabular-nums text-[#0F172A]">{formatNumber(visual.primaryValue)}</span>
          </div>
          <div className="h-5 w-full overflow-hidden rounded-md bg-[#E9EEF4]">
            <div className="h-full rounded-md bg-[#64748B]" style={{ width: `${width1}%` }} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-[#475569]">
            <span>{visual.secondaryLabel}</span>
            <span className={`font-mono font-semibold tabular-nums ${toneText}`}>
              {formatNumber(visual.secondaryValue)}
            </span>
          </div>
          <div className="h-5 w-full overflow-hidden rounded-md bg-[#E9EEF4]">
            <div className={`h-full rounded-md ${accentBar}`} style={{ width: `${width2}%` }} />
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#475569]">{visual.caption}</p>
    </div>
  );
}
