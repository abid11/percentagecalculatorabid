interface AdPlaceholderProps {
  format?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

/**
 * Pure static AdSense-prep placeholder container.
 * Contains no ad scripts, network calls, or ad unit IDs.
 */
export function AdPlaceholder({ format = 'leaderboard', className = '' }: AdPlaceholderProps) {
  const heightClass =
    format === 'rectangle'
      ? 'min-h-[220px]'
      : format === 'inline'
        ? 'min-h-[100px]'
        : 'min-h-[90px]';

  return (
    <aside
      aria-label="Advertisement"
      className={`flex w-full items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-5 text-center ${heightClass} ${className}`}
    >
      <span className="text-xs font-medium tracking-wide text-[#64748B]">Advertisement</span>
    </aside>
  );
}
