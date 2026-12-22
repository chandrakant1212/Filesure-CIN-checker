import { ArrowRight } from '@phosphor-icons/react';
import type { BatchSummary } from '../lib/types';

export type FilterKey =
  | 'all'
  | 'valid'
  | 'warning'
  | 'invalid'
  | 'company'
  | 'llp'
  | 'foreign_company'
  | 'duplicate';

interface SummaryStripProps {
  summary: BatchSummary;
  activeFilter: FilterKey;
  onSelectFilter: (filter: FilterKey) => void;
  onOpenFcrnPage: () => void;
}

interface StatCardProps {
  label: string;
  value: number;
  active: boolean;
  tone: 'neutral' | 'valid' | 'warning' | 'invalid' | 'brand';
  onClick: () => void;
}

const TONE_STYLES: Record<StatCardProps['tone'], { active: string; num: string }> = {
  neutral: {
    active: 'border-[var(--text-primary)] bg-[var(--surface-2)]',
    num: 'text-[var(--text-primary)]',
  },
  valid: {
    active: 'border-[var(--success-dot)] bg-[var(--success-tint)]',
    num: 'text-[var(--success)]',
  },
  warning: {
    active: 'border-[var(--rust-dot)] bg-[var(--rust-tint)]',
    num: 'text-[var(--rust-500)]',
  },
  invalid: {
    active: 'border-[var(--error)] bg-[var(--error-tint)]',
    num: 'text-[var(--error)]',
  },
  brand: {
    active: 'border-[var(--brand)] bg-[var(--lavender-100)]',
    num: 'text-[var(--brand-hover)]',
  },
};

function StatCard({ label, value, active, tone, onClick }: StatCardProps) {
  const styles = TONE_STYLES[tone];
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-w-0 cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition-colors duration-300 ${
        active ? styles.active : 'border-[var(--border)] bg-white hover:bg-[var(--surface-1)]'
      }`}
    >
      <span className="caption-4 text-[var(--text-muted)]">{label}</span>
      <span className={`heading-5 font-mono-code mt-1 ${styles.num}`}>
        {value.toLocaleString('en-IN')}
      </span>
    </button>
  );
}

export function SummaryStrip({
  summary,
  activeFilter,
  onSelectFilter,
  onOpenFcrnPage,
}: SummaryStripProps) {
  return (
    <section aria-label="Batch summary" className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard
          label="Total checked"
          value={summary.totalLines}
          active={activeFilter === 'all'}
          tone="neutral"
          onClick={() => onSelectFilter('all')}
        />
        <StatCard
          label="Valid"
          value={summary.validCount}
          active={activeFilter === 'valid'}
          tone="valid"
          onClick={() => onSelectFilter('valid')}
        />
        <StatCard
          label="Needs review"
          value={summary.warningCount}
          active={activeFilter === 'warning'}
          tone="warning"
          onClick={() => onSelectFilter('warning')}
        />
        <StatCard
          label="Invalid"
          value={summary.invalidCount}
          active={activeFilter === 'invalid'}
          tone="invalid"
          onClick={() => onSelectFilter('invalid')}
        />
        <StatCard
          label="Companies"
          value={summary.companyCount}
          active={activeFilter === 'company'}
          tone="neutral"
          onClick={() => onSelectFilter('company')}
        />
        <StatCard
          label="LLPs"
          value={summary.llpCount}
          active={activeFilter === 'llp'}
          tone="neutral"
          onClick={() => onSelectFilter('llp')}
        />
      </div>

      {summary.fcrnCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--lavender-300)] bg-[var(--lavender-100)] px-4 py-3">
          <p className="body-6 text-[var(--text-primary)]">
            Detected <strong className="font-mono-code">{summary.fcrnCount}</strong> foreign company{' '}
            {summary.fcrnCount === 1 ? 'number (FCRN)' : 'numbers (FCRNs)'}. View their decoded place of
            business breakdown on the dedicated FCRN page.
          </p>
          <button
            type="button"
            onClick={onOpenFcrnPage}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--brand)] bg-white px-3 py-1.5 button-sm text-[var(--brand-hover)] transition-colors duration-300 hover:bg-[var(--lavender-hover-bg)]"
          >
            <span>Open FCRN info page</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>
      )}

      {summary.truncatedFrom && (
        <p className="rounded-xl border border-[var(--rust-border)] bg-[var(--rust-tint)] px-4 py-3 body-6 text-[var(--rust-600)]">
          Input contained {summary.truncatedFrom.toLocaleString('en-IN')} lines. To keep your browser responsive,
          the first 50,000 lines were analyzed. Split larger files into batches to check the remainder.
        </p>
      )}
    </section>
  );
}
