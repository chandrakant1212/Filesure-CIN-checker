import { ArrowSquareOut, CheckCircle, Info, WarningCircle, Wrench, XCircle } from '@phosphor-icons/react';
import type { IdentifierSegment, ParsedResult } from '../lib/types';

interface AnatomyRulerProps {
  result: ParsedResult;
  onApplyFix?: (lineNumber: number, fixedValue: string) => void;
  onOpenFcrnPage?: () => void;
}

const SEG_TONE: Record<IdentifierSegment['state'], { box: string; char: string; dot: string }> = {
  ok: {
    box: 'border-[var(--border)] bg-white',
    char: 'text-[var(--text-primary)]',
    dot: 'bg-[var(--success-dot)]',
  },
  warning: {
    box: 'border-[var(--rust-border)] bg-[var(--rust-tint)]',
    char: 'text-[var(--rust-600)]',
    dot: 'bg-[var(--rust-dot)]',
  },
  error: {
    box: 'border-[var(--error-border)] bg-[var(--error-tint)]',
    char: 'text-[var(--error)]',
    dot: 'bg-[var(--error)]',
  },
};

export function AnatomyRuler({ result, onApplyFix, onOpenFcrnPage }: AnatomyRulerProps) {
  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="caption-3 uppercase tracking-wide text-[var(--text-muted)]">
            Character by character breakdown · Line {result.lineNumber}
          </p>
          <p className="body-6 text-[var(--text-secondary)]">
            {result.entityKind === 'company'
              ? 'Each segment corresponds to an official MCA CIN field.'
              : result.entityKind === 'llp'
                ? 'Domestic LLPINs are 8 characters including the hyphen and do not encode state or year.'
                : result.entityKind === 'foreign_company'
                  ? 'FCRN identifies a foreign company registered under Form FC-1.'
                  : 'This line did not match CIN, LLPIN, or FCRN structure.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {result.suggestedFix && onApplyFix && (
            <button
              type="button"
              onClick={() => onApplyFix(result.lineNumber, result.suggestedFix!)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--brand)] bg-[var(--brand)] px-3 py-1.5 button-xsm text-white transition-colors duration-300 hover:bg-[var(--brand-hover)]"
            >
              <Wrench size={14} weight="bold" />
              <span>Apply fix: {result.suggestedFix}</span>
            </button>
          )}

          {result.entityKind === 'foreign_company' && onOpenFcrnPage && (
            <button
              type="button"
              onClick={onOpenFcrnPage}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--lavender-400)] bg-white px-3 py-1.5 button-xsm text-[var(--brand-hover)] transition-colors duration-300 hover:bg-[var(--lavender-200)]"
            >
              <span>Inspect on FCRN page</span>
              <ArrowSquareOut size={14} />
            </button>
          )}

          {result.status === 'valid' && (
            <a
              href={`https://www.filesure.in/search?q=${encodeURIComponent(result.normalized)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3 py-1.5 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--lavender-400)] hover:text-[var(--brand-hover)]"
            >
              <span>Look up on FileSure</span>
              <ArrowSquareOut size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Color-coded segment ruler */}
      <div className="flex flex-wrap gap-2">
        {result.segments.map((seg) => {
          const tone = SEG_TONE[seg.state];
          return (
            <div
              key={`${seg.id}-${seg.start}`}
              className={`flex min-w-[78px] flex-1 basis-[120px] flex-col rounded-lg border p-2.5 ${tone.box}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="caption-4 text-[var(--text-muted)]">{seg.label}</span>
                <span className={`h-2 w-2 rounded-full ${tone.dot}`} aria-hidden="true" />
              </div>
              <span className={`font-mono-code mt-1 break-all text-base font-semibold tracking-wider ${tone.char}`}>
                {seg.value}
              </span>
              <span className="caption-5 mt-1 font-medium text-[var(--text-primary)]">
                {seg.meaning}
              </span>
              {seg.detail && (
                <span className="caption-5 mt-0.5 text-[var(--text-muted)]">{seg.detail}</span>
              )}
              <span className="caption-5 font-mono-code mt-1 text-[#9ca3af]">
                Pos {seg.start + 1}
                {seg.end - seg.start > 1 ? ` to ${seg.end}` : ''}
              </span>
            </div>
          );
        })}
      </div>

      {/* Normalizations applied */}
      {result.normalizations.length > 0 && (
        <div className="flex flex-wrap items-start gap-2 rounded-lg border border-[var(--lavender-300)] bg-[var(--lavender-100)] px-3 py-2">
          <Info size={16} className="mt-0.5 shrink-0 text-[var(--brand-hover)]" />
          <div className="caption-2 text-[var(--text-primary)]">
            <strong className="font-semibold">Input cleaned automatically:</strong>{' '}
            {result.normalizations.join(', ')}.
          </div>
        </div>
      )}

      {/* Diagnostics list */}
      {result.diagnostics.length > 0 ? (
        <ul className="space-y-1.5">
          {result.diagnostics.map((d, idx) => (
            <li
              key={`${d.segment ?? 'diag'}-${idx}`}
              className={`flex items-start gap-2 rounded-lg border px-3 py-2 caption-2 ${
                d.severity === 'error'
                  ? 'border-[var(--error-border)] bg-[var(--error-tint)] text-[var(--error)]'
                  : 'border-[var(--rust-border)] bg-[var(--rust-tint)] text-[var(--rust-600)]'
              }`}
            >
              {d.severity === 'error' ? (
                <XCircle size={16} weight="fill" className="mt-0.5 shrink-0" />
              ) : (
                <WarningCircle size={16} weight="fill" className="mt-0.5 shrink-0" />
              )}
              <span>
                {d.segment ? <strong>{d.segment}: </strong> : null}
                {d.message}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex items-center gap-2 rounded-lg border border-[var(--success-border)] bg-[var(--success-tint)] px-3 py-2 caption-2 text-[var(--success)]">
          <CheckCircle size={16} weight="fill" />
          <span>All format checks, statutory year rules, and strict serial checks passed.</span>
        </div>
      )}
    </div>
  );
}
