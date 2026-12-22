import { Check, Copy, DownloadSimple, MagnifyingGlass } from '@phosphor-icons/react';
import { useState } from 'react';
import { exportToCsv, exportToJson, triggerFileDownload } from '../lib/export';
import type { BatchSummary, ParsedResult } from '../lib/types';
import type { FilterKey } from './SummaryStrip';

interface ResultsToolbarProps {
  results: ParsedResult[];
  filteredResults: ParsedResult[];
  summary: BatchSummary;
  activeFilter: FilterKey;
  searchQuery: string;
  onFilterChange: (filter: FilterKey) => void;
  onSearchChange: (q: string) => void;
}

export function ResultsToolbar({
  results,
  filteredResults,
  summary,
  activeFilter,
  searchQuery,
  onFilterChange,
  onSearchChange,
}: ResultsToolbarProps) {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const pills: Array<{ key: FilterKey; label: string; count: number }> = [
    { key: 'all', label: 'All', count: summary.totalLines },
    { key: 'valid', label: 'Valid', count: summary.validCount },
    { key: 'warning', label: 'Needs review', count: summary.warningCount },
    { key: 'invalid', label: 'Invalid', count: summary.invalidCount },
    { key: 'company', label: 'Companies', count: summary.companyCount },
    { key: 'llp', label: 'LLPs', count: summary.llpCount },
    ...(summary.fcrnCount > 0
      ? [{ key: 'foreign_company' as FilterKey, label: 'FCRN', count: summary.fcrnCount }]
      : []),
    ...(summary.duplicateCount > 0
      ? [{ key: 'duplicate' as FilterKey, label: 'Duplicates', count: summary.duplicateCount }]
      : []),
  ];

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      setCopiedLabel('Copy unavailable');
      window.setTimeout(() => setCopiedLabel(null), 1800);
    }
  };

  return (
    <div className="glass-data-surface space-y-3 rounded-2xl p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        {pills.map((pill) => {
          const isActive = activeFilter === pill.key;
          return (
            <button
              key={pill.key}
              type="button"
              onClick={() => onFilterChange(pill.key)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 caption-3 transition-colors duration-300 ${
                isActive
                  ? 'border-[var(--brand)] bg-[var(--brand)] text-white'
                  : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:border-[var(--lavender-300)] hover:bg-[var(--lavender-100)]'
              }`}
            >
              <span>{pill.label}</span>
              <span className={`font-mono-code ${isActive ? 'text-white/90' : 'text-[var(--text-muted)]'}`}>
                {pill.count.toLocaleString('en-IN')}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[320px]">
          <MagnifyingGlass
            size={16}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by ID, state, year, or error"
            aria-label="Filter results"
            className="w-full rounded-lg border border-[var(--border-input)] bg-[var(--surface-1)] py-2 pr-3 pl-9 body-6 text-[var(--text-primary)] placeholder:text-[#9ca3af] transition-colors duration-300 focus:border-[var(--brand)] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              void copyText(
                results.filter((r) => r.status === 'valid').map((r) => r.normalized).join('\n'),
                'Copied valid'
              )
            }
            disabled={summary.validCount === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-white px-3 py-2 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copiedLabel === 'Copied valid' ? <Check size={14} className="text-[var(--success)]" /> : <Copy size={14} />}
            <span>{copiedLabel === 'Copied valid' ? 'Copied valid' : 'Copy valid'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              void copyText(
                results
                  .filter((r) => r.status === 'invalid')
                  .map((r) => `${r.rawInput.trim()} — ${r.diagnostics.map((d) => d.message).join(' ')}`)
                  .join('\n'),
                'Copied errors'
              )
            }
            disabled={summary.invalidCount === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-white px-3 py-2 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:bg-[var(--surface-2)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {copiedLabel === 'Copied errors' ? <Check size={14} className="text-[var(--success)]" /> : <Copy size={14} />}
            <span>{copiedLabel === 'Copied errors' ? 'Copied errors' : 'Copy errors'}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              triggerFileDownload(
                exportToCsv(filteredResults),
                'cin-llpin-check-results.csv',
                'text/csv;charset=utf-8'
              )
            }
            disabled={filteredResults.length === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-white px-3 py-2 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--lavender-400)] hover:bg-[var(--lavender-200)] hover:text-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <DownloadSimple size={14} />
            <span>CSV</span>
          </button>

          <button
            type="button"
            onClick={() =>
              triggerFileDownload(
                exportToJson(filteredResults),
                'cin-llpin-check-results.json',
                'application/json;charset=utf-8'
              )
            }
            disabled={filteredResults.length === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-white px-3 py-2 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--lavender-400)] hover:bg-[var(--lavender-200)] hover:text-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <DownloadSimple size={14} />
            <span>JSON</span>
          </button>
        </div>
      </div>

      <p className="caption-5 text-[var(--text-muted)]">
        Showing <span className="font-mono-code">{filteredResults.length.toLocaleString('en-IN')}</span> of{' '}
        <span className="font-mono-code">{summary.totalLines.toLocaleString('en-IN')}</span> entries
        {summary.blankLinesSkipped > 0
          ? ` · ${summary.blankLinesSkipped.toLocaleString('en-IN')} blank ${summary.blankLinesSkipped === 1 ? 'line' : 'lines'} skipped`
          : ''}
        {` · parsed in ${summary.parseTimeMs} ms`}
      </p>
    </div>
  );
}
