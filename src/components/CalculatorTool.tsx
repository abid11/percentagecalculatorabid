import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Check,
  Copy,
  History,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import {
  CALCULATOR_MODES,
  calculatePercentage,
  getModeMeta,
  loadHistory,
  MAX_HISTORY_ITEMS,
  MODE_PRESETS,
  saveHistory,
  type AdjustDirection,
  type CalculatorMode,
  type HistoryEntry,
} from '../lib/calculator';
import { VisualBar } from './VisualBar';

interface CalculatorToolProps {
  initialMode?: CalculatorMode;
  onModeChange?: (mode: CalculatorMode) => void;
}

export function CalculatorTool({ initialMode = 'percent-of', onModeChange }: CalculatorToolProps) {
  const [mode, setMode] = useState<CalculatorMode>(initialMode);
  const [inputX, setInputX] = useState<string>(() => getModeMeta(initialMode).defaultX);
  const [inputY, setInputY] = useState<string>(() => getModeMeta(initialMode).defaultY);
  const [direction, setDirection] = useState<AdjustDirection>('increase');
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    if (initialMode && initialMode !== mode) {
      const meta = getModeMeta(initialMode);
      setMode(initialMode);
      setInputX(meta.defaultX);
      setInputY(meta.defaultY);
      setCopied(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  const modeMeta = useMemo(() => getModeMeta(mode), [mode]);
  const presets = MODE_PRESETS[mode];

  const result = useMemo(
    () => calculatePercentage(mode, inputX, inputY, direction),
    [mode, inputX, inputY, direction]
  );

  const handleSelectMode = (nextMode: CalculatorMode) => {
    const meta = getModeMeta(nextMode);
    setMode(nextMode);
    setInputX(meta.defaultX);
    setInputY(meta.defaultY);
    setCopied(false);
    setSavedToast(false);
    onModeChange?.(nextMode);
  };

  const handlePresetClick = (preset: { x: string; y: string; direction?: AdjustDirection }) => {
    setInputX(preset.x);
    setInputY(preset.y);
    if (preset.direction) setDirection(preset.direction);
    setCopied(false);
    setSavedToast(false);
  };

  const handleSwap = () => {
    setInputX(inputY);
    setInputY(inputX);
    setCopied(false);
  };

  const handleClear = () => {
    setInputX('');
    setInputY('');
    setCopied(false);
    setSavedToast(false);
  };

  const pushToHistory = () => {
    if (!result.valid) return;
    const entry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      mode,
      x: inputX.trim(),
      y: inputY.trim(),
      direction: mode === 'adjust-by-percent' ? direction : undefined,
      summaryText: result.summaryText,
      headlineValue: result.headlineValue,
    };
    setHistory((prev) => {
      const deduped = prev.filter((item) => item.summaryText !== entry.summaryText);
      const next = [entry, ...deduped].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(next);
      return next;
    });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1600);
  };

  const handleCopy = async () => {
    if (!result.valid) return;
    try {
      await navigator.clipboard.writeText(result.copyText);
    } catch {
      const area = document.createElement('textarea');
      area.value = result.copyText;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    pushToHistory();
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleRestoreHistory = (entry: HistoryEntry) => {
    setMode(entry.mode);
    setInputX(entry.x);
    setInputY(entry.y);
    if (entry.direction) setDirection(entry.direction);
    setCopied(false);
    onModeChange?.(entry.mode);
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveHistory(next);
      return next;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const headlineColor = !result.valid
    ? 'text-[#0F172A]'
    : result.tone === 'positive'
      ? 'text-[#047857]'
      : result.tone === 'negative'
        ? 'text-[#B91C1C]'
        : 'text-[#0F4C81]';

  return (
    <section
      id="calculator"
      aria-label="Interactive Percentage Calculator"
      className="scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm"
    >
      {/* Mode selector bar */}
      <div className="border-b border-[#E2E8F0] p-3 sm:p-4">
        <div
          role="tablist"
          aria-label="Percentage calculation modes"
          className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {CALCULATOR_MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSelectMode(m.id)}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
                  active
                    ? 'bg-[#0F4C81] text-white'
                    : 'bg-[#F1F4F8] text-[#334155] hover:bg-[#E2E8F0] hover:text-[#0F172A]'
                }`}
              >
                {m.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main workspace: inputs left, result & steps right */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Zone: Inputs & Presets */}
        <div className="space-y-6 border-b border-[#E2E8F0] p-5 sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#0F172A]">{modeMeta.label}</h2>
            <p className="mt-1 text-sm text-[#475569]">{modeMeta.description}</p>
          </div>

          {mode === 'adjust-by-percent' && (
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Adjustment direction">
              <button
                type="button"
                onClick={() => setDirection('increase')}
                aria-pressed={direction === 'increase'}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  direction === 'increase'
                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                Increase (+%)
              </button>
              <button
                type="button"
                onClick={() => setDirection('decrease')}
                aria-pressed={direction === 'decrease'}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  direction === 'decrease'
                    ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C]'
                    : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:bg-[#F8FAFC]'
                }`}
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                Decrease (−%)
              </button>
            </div>
          )}

          {/* Numeric Inputs */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="calc-input-x" className="block text-sm font-medium text-[#0F172A]">
                {modeMeta.inputXLabel}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="calc-input-x"
                  type="text"
                  inputMode="decimal"
                  value={inputX}
                  onChange={(e) => setInputX(e.target.value)}
                  placeholder="0"
                  aria-describedby="calc-formula-hint"
                  className="block min-h-[52px] w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 pr-10 font-mono text-lg font-medium tabular-nums text-[#0F172A] transition-colors placeholder:text-[#94A3B8] focus:border-[#0F4C81] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C81]/25"
                />
                {modeMeta.inputXUnit && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center font-mono text-base text-[#64748B]"
                  >
                    {modeMeta.inputXUnit}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="calc-input-y" className="block text-sm font-medium text-[#0F172A]">
                {modeMeta.inputYLabel}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="calc-input-y"
                  type="text"
                  inputMode="decimal"
                  value={inputY}
                  onChange={(e) => setInputY(e.target.value)}
                  placeholder="0"
                  aria-describedby="calc-formula-hint"
                  className="block min-h-[52px] w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 pr-10 font-mono text-lg font-medium tabular-nums text-[#0F172A] transition-colors placeholder:text-[#94A3B8] focus:border-[#0F4C81] focus:outline-2 focus:outline-offset-0 focus:outline-[#0F4C81]/25"
                />
                {modeMeta.inputYUnit && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center font-mono text-base text-[#64748B]"
                  >
                    {modeMeta.inputYUnit}
                  </span>
                )}
              </div>
            </div>
          </div>

          <p id="calc-formula-hint" className="text-xs text-[#64748B]">
            Formula: <span className="font-mono text-[#334155]">{modeMeta.formulaText}</span>
          </p>

          {/* Utility actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSwap}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F1F4F8] hover:text-[#0F172A] cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
              Swap values
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F1F4F8] hover:text-[#0F172A] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
            <button
              type="button"
              onClick={pushToHistory}
              disabled={!result.valid}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F1F4F8] hover:text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {savedToast ? (
                <>
                  <Check className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Save to history
                </>
              )}
            </button>
          </div>

          {/* Quick preset chips */}
          <div className="space-y-2 border-t border-[#E2E8F0] pt-5">
            <span className="block text-xs font-medium text-[#64748B]">Quick examples</span>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className="min-h-[40px] rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium tabular-nums text-[#334155] transition-colors hover:border-[#0F4C81] hover:bg-[#EBF3FA] hover:text-[#0F4C81] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Zone: Live Result, Visual Bar, Formula & Steps */}
        <div className="flex flex-col justify-between bg-[#FAFBFD] p-5 sm:p-6 lg:col-span-6 lg:rounded-br-2xl">
          {!result.valid ? (
            <div
              role="alert"
              className="flex flex-col items-start gap-3 rounded-xl border border-[#F59E0B]/40 bg-[#FFFBEB] p-5"
            >
              <div className="flex items-center gap-2 text-[#92400E]">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold">{result.errorTitle}</h3>
              </div>
              <p className="text-sm leading-relaxed text-[#78350F]">{result.errorMessage}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Prominent Result Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">Result</p>
                  <output
                    htmlFor="calc-input-x calc-input-y"
                    aria-live="polite"
                    className={`mt-1 block font-mono text-4xl font-semibold tracking-tight tabular-nums break-all sm:text-5xl ${headlineColor}`}
                  >
                    {result.headlineValue}
                  </output>
                  <p className="mt-1.5 text-sm font-medium text-[#334155]">
                    {result.summaryText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B3A63] cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy result
                    </>
                  )}
                </button>
              </div>

              {/* Visual Bar */}
              <div className="border-t border-[#E2E8F0] pt-5">
                <VisualBar visual={result.visual} />
              </div>

              {/* Formula & Step-by-Step Working */}
              <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#64748B]">Formula used</span>
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 font-mono text-xs sm:text-sm text-[#0F172A] break-words">
                    <div>{result.formulaTemplate}</div>
                    <div className="mt-1 text-[#0F4C81]">{result.formulaSubstituted}</div>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-xs font-medium text-[#64748B]">Step-by-step working</span>
                  <ol className="space-y-2">
                    {result.steps.map((step, index) => (
                      <li
                        key={step.title}
                        className="flex items-start gap-3 text-sm"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF3FA] font-mono text-xs font-semibold text-[#0F4C81]">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[#334155]">{step.title}</p>
                          <p className="font-mono text-xs sm:text-sm font-medium text-[#0F172A] tabular-nums break-words">
                            {step.expression}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Local Calculation History */}
      <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4 sm:px-6 rounded-b-2xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-[#0F172A]">
            <History className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span>Recent calculations</span>
            <span className="text-xs font-normal text-[#64748B]">· Stored locally in browser</span>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="min-h-[36px] text-xs font-medium text-[#64748B] hover:text-[#B91C1C] cursor-pointer"
            >
              Clear history
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="mt-2.5 text-xs text-[#64748B]">
            No saved calculations yet. Click &ldquo;Copy result&rdquo; or &ldquo;Save to history&rdquo; to keep a local record you can reopen anytime.
          </p>
        ) : (
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {history.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2"
              >
                <button
                  type="button"
                  onClick={() => handleRestoreHistory(item)}
                  className="min-w-0 flex-1 text-left cursor-pointer hover:text-[#0F4C81]"
                  title="Restore this calculation"
                >
                  <span className="block truncate font-mono text-xs font-medium tabular-nums text-[#0F172A]">
                    {item.summaryText}
                  </span>
                  <span className="block text-[11px] text-[#64748B]">
                    {getModeMeta(item.mode).shortLabel}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteHistory(item.id)}
                  aria-label={`Remove ${item.summaryText} from history`}
                  className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-md text-[#64748B] hover:bg-[#FEE2E2] hover:text-[#B91C1C] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
