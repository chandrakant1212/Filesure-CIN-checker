import { CaretDown, CaretLeft, CaretRight, CheckCircle, WarningCircle, XCircle } from '@phosphor-icons/react';
import { Fragment, useEffect, useState } from 'react';
import type { ParsedResult } from '../lib/types';
import { AnatomyRuler } from './AnatomyRuler';

interface ResultsTableProps {
  results: ParsedResult[];
  onApplyFix: (lineNumber: number, fixedValue: string) => void;
  onOpenFcrnPage: () => void;
}

const PAGE_SIZE = 100;

export function StatusBadge({ status }: { status: ParsedResult['status'] }) {
  if (status === 'valid') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--success-border)] bg-[var(--success-tint)] px-2.5 py-0.5 caption-3 text-[var(--success)] whitespace-nowrap">
        <CheckCircle size={13} weight="fill" />
        Valid
      </span>
    );
  }
  if (status === 'warning') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--rust-border)] bg-[var(--rust-tint)] px-2.5 py-0.5 caption-3 text-[var(--rust-500)] whitespace-nowrap">
        <WarningCircle size={13} weight="fill" />
        Review
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--error-border)] bg-[var(--error-tint)] px-2.5 py-0.5 caption-3 text-[var(--error)] whitespace-nowrap">
      <XCircle size={13} weight="fill" />
      Invalid
    </span>
  );
}

export function ResultsTable({ results, onApplyFix, onOpenFcrnPage }: ResultsTableProps) {
  const [expandedLine, setExpandedLine] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
    setExpandedLine(null);
  }, [results.length]);

  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = results.slice(startIndex, startIndex + PAGE_SIZE);

  if (results.length === 0) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-white p-8 text-center">
        <p className="title-3 text-[var(--text-primary)]">No rows match the current filter</p>
        <p className="body-6 mt-1 text-[var(--text-muted)]">
          Clear your search text or pick another filter pill above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Desktop structured table */}
      <div className="glass-data-surface hidden overflow-hidden rounded-2xl md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-2)] caption-3 text-[var(--text-muted)]">
                <th className="py-3 pr-2 pl-4">#</th>
                <th className="px-3 py-3">Identifier</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Entity</th>
                <th className="px-3 py-3">Listing</th>
                <th className="px-3 py-3">State / RoC</th>
                <th className="px-3 py-3">Year</th>
                <th className="px-3 py-3">Type</th>
                <th className="py-3 pr-4 pl-3">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {pageItems.map((row) => {
                const isOpen = expandedLine === row.lineNumber;
                const firstDiagnostic = row.diagnostics[0]?.message;
                return (
                  <Fragment key={`${row.lineNumber}-${row.normalized}`}>
                    <tr
                      onClick={() => setExpandedLine(isOpen ? null : row.lineNumber)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setExpandedLine(isOpen ? null : row.lineNumber);
                        }
                      }}
                      tabIndex={0}
                      aria-expanded={isOpen}
                      className={`cursor-pointer transition-colors duration-200 hover:bg-[var(--surface-1)] ${
                        isOpen ? 'bg-[var(--surface-1)]' : 'bg-white'
                      }`}
                    >
                      <td className="py-3 pr-2 pl-4 caption-5 font-mono-code text-[var(--text-muted)]">
                        {row.lineNumber}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <CaretDown
                            size={14}
                            className={`shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                            }`}
                          />
                          <span className="font-mono-code body-5 text-[var(--text-primary)] whitespace-nowrap">
                            {row.normalized}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={row.status} />
                      </td>
                      <td className="px-3 py-3 body-6 text-[var(--text-primary)] whitespace-nowrap">
                        {row.entityLabel}
                      </td>
                      <td className="px-3 py-3 body-6 text-[var(--text-secondary)] whitespace-nowrap">
                        {row.listingStatus}
                      </td>
                      <td className="px-3 py-3">
                        <div className="body-6 text-[var(--text-primary)]">{row.stateName}</div>
                        {row.rocOffice && (
                          <div className="caption-5 text-[var(--text-muted)]">{row.rocOffice}</div>
                        )}
                      </td>
                      <td className="px-3 py-3 body-6 font-mono-code text-[var(--text-primary)] whitespace-nowrap">
                        {row.incorporationYear ?? '—'}
                      </td>
                      <td className="px-3 py-3">
                        <div className="body-6 text-[var(--text-primary)]">{row.companyTypeLabel}</div>
                        {row.industryCode && (
                          <div className="caption-5 font-mono-code text-[var(--text-muted)]">
                            NIC {row.industryCode}
                          </div>
                        )}
                      </td>
                      <td className="max-w-[260px] py-3 pr-4 pl-3">
                        {firstDiagnostic ? (
                          <p
                            className={`caption-5 line-clamp-2 ${
                              row.status === 'invalid'
                                ? 'text-[var(--error)]'
                                : 'text-[var(--rust-600)]'
                            }`}
                          >
                            {firstDiagnostic}
                          </p>
                        ) : (
                          <p className="caption-5 line-clamp-2 text-[var(--text-muted)]">
                            {row.entityKind === 'company'
                              ? row.industryDescription
                              : row.entityKind === 'foreign_company'
                                ? 'Valid Form FC-1 identifier'
                                : 'Valid domestic LLPIN'}
                          </p>
                        )}
                      </td>
                    </tr>
                    {isOpen && (
                      <tr>
                        <td colSpan={9} className="bg-white px-4 py-3">
                          <AnatomyRuler
                            result={row}
                            onApplyFix={onApplyFix}
                            onOpenFcrnPage={onOpenFcrnPage}
                          />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile stacked cards (390px friendly, zero horizontal overflow) */}
      <div className="space-y-2 md:hidden">
        {pageItems.map((row) => {
          const isOpen = expandedLine === row.lineNumber;
          const firstDiagnostic = row.diagnostics[0]?.message;
          return (
            <article
              key={`m-${row.lineNumber}-${row.normalized}`}
              className="glass-data-surface rounded-2xl p-3"
            >
              <button
                type="button"
                onClick={() => setExpandedLine(isOpen ? null : row.lineNumber)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-start justify-between gap-2 text-left"
              >
                <div className="min-w-0">
                  <div className="caption-5 font-mono-code text-[var(--text-muted)]">
                    Line {row.lineNumber} · {row.entityLabel}
                  </div>
                  <div className="font-mono-code body-4 mt-0.5 break-all text-[var(--text-primary)]">
                    {row.normalized}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <StatusBadge status={row.status} />
                  <CaretDown
                    size={16}
                    className={`text-[var(--text-muted)] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[var(--brand)]' : ''
                    }`}
                  />
                </div>
              </button>

              <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border)] pt-3 caption-5">
                <div>
                  <dt className="text-[var(--text-muted)]">Listing</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{row.listingStatus}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Year</dt>
                  <dd className="font-mono-code font-medium text-[var(--text-primary)]">
                    {row.incorporationYear ?? '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">State</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{row.stateName}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Type</dt>
                  <dd className="font-medium text-[var(--text-primary)]">{row.companyTypeLabel}</dd>
                </div>
              </dl>

              {firstDiagnostic && (
                <p
                  className={`mt-2 rounded-lg border px-2.5 py-1.5 caption-5 ${
                    row.status === 'invalid'
                      ? 'border-[var(--error-border)] bg-[var(--error-tint)] text-[var(--error)]'
                      : 'border-[var(--rust-border)] bg-[var(--rust-tint)] text-[var(--rust-600)]'
                  }`}
                >
                  {firstDiagnostic}
                </p>
              )}

              {isOpen && (
                <div className="mt-3">
                  <AnatomyRuler
                    result={row}
                    onApplyFix={onApplyFix}
                    onOpenFcrnPage={onOpenFcrnPage}
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Pagination for very long lists */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-white px-4 py-3">
          <p className="caption-2 text-[var(--text-muted)]">
            Showing <span className="font-mono-code">{(startIndex + 1).toLocaleString('en-IN')}</span> to{' '}
            <span className="font-mono-code">
              {Math.min(startIndex + PAGE_SIZE, results.length).toLocaleString('en-IN')}
            </span>{' '}
            of <span className="font-mono-code">{results.length.toLocaleString('en-IN')}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                setExpandedLine(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-white px-3 py-1.5 button-xsm text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <CaretLeft size={14} />
              Prev
            </button>
            <span className="caption-4 font-mono-code text-[var(--text-secondary)]">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                setExpandedLine(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-white px-3 py-1.5 button-xsm text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <CaretRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
