import {
  ArrowRight,
  CheckCircle,
  Lightning,
  MagnifyingGlass,
  ShieldCheck,
  Sparkle,
  WarningCircle,
  Wrench,
  XCircle,
} from '@phosphor-icons/react';
import { type FormEvent, useState } from 'react';
import { parseIdentifier } from '../lib/parseIdentifier';
import type { ParsedResult } from '../lib/types';
import { GlassButton } from './GlassButton';

interface HeroSearchPanelProps {
  onSendToBulk: (text: string) => void;
  onOpenFcrnPage: () => void;
}

export function HeroSearchPanel({ onSendToBulk, onOpenFcrnPage }: HeroSearchPanelProps) {
  const [query, setQuery] = useState('');
  const [quickResult, setQuickResult] = useState<ParsedResult | null>(null);
  const [emptyHint, setEmptyHint] = useState(false);

  const runCheck = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setQuickResult(null);
      setEmptyHint(true);
      return;
    }
    setEmptyHint(false);

    // Multi-line paste routes straight into the full bulk workspace
    if (/[\r\n]/.test(trimmed)) {
      onSendToBulk(raw);
      document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    setQuickResult(parseIdentifier(trimmed, 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCheck(query);
  };

  return (
    <div className="glass-panel mx-auto mt-8 w-full max-w-[700px] rounded-3xl p-2 sm:p-3">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 rounded-2xl border border-[rgba(232,216,250,0.22)] bg-[rgba(34,12,58,0.44)] p-2 sm:flex-row sm:items-center sm:rounded-full"
      >
        <div className="relative flex min-w-0 flex-1 items-center">
          <MagnifyingGlass
            size={19}
            weight="bold"
            className="pointer-events-none absolute left-3 text-[var(--lavender-200)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              if (emptyHint && val.trim()) setEmptyHint(false);
              if (quickResult && val.trim() === '') setQuickResult(null);
            }}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData('text');
              if (/[\r\n]/.test(pasted.trim())) {
                e.preventDefault();
                onSendToBulk(pasted);
                document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            spellCheck={false}
            autoCapitalize="characters"
            autoCorrect="off"
            aria-label="Enter a CIN, LLPIN, or FCRN"
            placeholder="Enter CIN, LLPIN or FCRN..."
            className="font-mono-code w-full min-w-0 bg-transparent py-2.5 pr-3 pl-10 text-sm text-white placeholder:text-[rgba(232,216,250,0.68)] focus:outline-none sm:text-base"
          />
        </div>

        <GlassButton variant="purple" size="md" type="submit" className="w-full shrink-0 sm:w-auto">
          <Lightning size={16} weight="fill" />
          <span>Check</span>
        </GlassButton>
      </form>

      {emptyHint && (
        <p role="status" className="mt-2 px-3 caption-2 text-[#ffd9d9]">
          Enter a CIN, LLPIN, or FCRN above, or paste a list below.
        </p>
      )}

      {/* Live instant decoded card wired directly to parseIdentifier() */}
      {quickResult && (
        <div className="motion-enter mt-2 rounded-2xl border border-[rgba(232,216,250,0.28)] bg-white p-4 text-left text-[var(--text-body)]">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="caption-5 font-mono-code text-[var(--text-muted)]">
                {quickResult.entityLabel}
              </div>
              <div className="font-mono-code body-1 mt-0.5 break-all text-[var(--text-primary)]">
                {quickResult.normalized}
              </div>
            </div>

            {quickResult.status === 'valid' ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--success-border)] bg-[var(--success-tint)] px-2.5 py-0.5 caption-3 text-[var(--success)]">
                <CheckCircle size={13} weight="fill" />
                Valid
              </span>
            ) : quickResult.status === 'warning' ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--rust-border)] bg-[var(--rust-tint)] px-2.5 py-0.5 caption-3 text-[var(--rust-500)]">
                <WarningCircle size={13} weight="fill" />
                Review
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--error-border)] bg-[var(--error-tint)] px-2.5 py-0.5 caption-3 text-[var(--error)]">
                <XCircle size={13} weight="fill" />
                Invalid
              </span>
            )}
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-3 caption-5 sm:grid-cols-4">
            <div>
              <dt className="text-[var(--text-muted)]">Listing</dt>
              <dd className="font-medium text-[var(--text-primary)]">{quickResult.listingStatus}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">State / RoC</dt>
              <dd className="font-medium text-[var(--text-primary)]">{quickResult.stateName}</dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Year</dt>
              <dd className="font-mono-code font-medium text-[var(--text-primary)]">
                {quickResult.incorporationYear ?? 'Not encoded'}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--text-muted)]">Type</dt>
              <dd className="font-medium text-[var(--text-primary)]">{quickResult.companyTypeLabel}</dd>
            </div>
          </dl>

          {quickResult.diagnostics.length > 0 && (
            <p
              className={`mt-3 rounded-lg border px-3 py-2 caption-2 ${
                quickResult.status === 'invalid'
                  ? 'border-[var(--error-border)] bg-[var(--error-tint)] text-[var(--error)]'
                  : 'border-[var(--rust-border)] bg-[var(--rust-tint)] text-[var(--rust-600)]'
              }`}
            >
              {quickResult.diagnostics[0]?.message}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {quickResult.suggestedFix && (
              <button
                type="button"
                onClick={() => {
                  setQuery(quickResult.suggestedFix!);
                  runCheck(quickResult.suggestedFix!);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--brand)] bg-[var(--brand)] px-3 py-1.5 button-xsm text-white transition-colors duration-300 hover:bg-[var(--brand-hover)]"
              >
                <Wrench size={13} weight="bold" />
                <span>Apply fix: {quickResult.suggestedFix}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onSendToBulk(quickResult.suggestedFix ?? query);
                document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-3 py-1.5 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--brand)] hover:text-[var(--brand-hover)]"
            >
              <span>Inspect in bulk checker</span>
              <ArrowRight size={13} />
            </button>

            {quickResult.entityKind === 'foreign_company' && (
              <button
                type="button"
                onClick={() => {
                  onSendToBulk(query);
                  onOpenFcrnPage();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--lavender-300)] bg-[var(--lavender-100)] px-3 py-1.5 button-xsm text-[var(--brand-hover)] transition-colors duration-300 hover:bg-[var(--lavender-200)]"
              >
                <span>Open FCRN info page</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Verifiable trust indicators inside the glass panel */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-2 pb-1 caption-4 text-[var(--lavender-200)]">
        <span className="inline-flex items-center gap-1.5">
          <Sparkle size={14} weight="fill" className="text-[var(--lavender-300)]" />
          Instant results
        </span>
        <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5">
          <Lightning size={14} weight="fill" className="text-[var(--lavender-300)]" />
          Strict MCA rules
        </span>
        <span className="hidden h-3 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={14} weight="fill" className="text-[var(--lavender-300)]" />
          Browser only privacy
        </span>
      </div>
    </div>
  );
}
