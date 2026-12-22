import { ArrowLeft, ArrowSquareOut, GlobeHemisphereWest, ShieldCheck } from '@phosphor-icons/react';
import type { ParsedResult } from '../lib/types';
import { AnatomyRuler } from './AnatomyRuler';
import { GlassButton } from './GlassButton';
import { MarbleBackdrop } from './MarbleBackdrop';
import { StatusBadge } from './ResultsTable';

interface FcrnPageProps {
  fcrnResults: ParsedResult[];
  onBackToChecker: () => void;
  onLoadFcrnSample: () => void;
}

const STATUTORY_FORMS = [
  {
    form: 'Form FC-1',
    purpose: 'Filed within 30 days of establishing a place of business in India under Section 380.',
  },
  {
    form: 'Form FC-2',
    purpose: 'Return of alteration in the charter, directors, or principal office documents.',
  },
  {
    form: 'Form FC-3',
    purpose: 'Annual financial accounts and list of all places of business established in India.',
  },
  {
    form: 'Form FC-4',
    purpose: 'Annual return of a foreign company filed within 60 days from the close of the financial year.',
  },
];

export function FcrnPage({ fcrnResults, onBackToChecker, onLoadFcrnSample }: FcrnPageProps) {
  const validCount = fcrnResults.filter((r) => r.status === 'valid').length;
  const invalidCount = fcrnResults.filter((r) => r.status === 'invalid').length;

  return (
    <main id="main-content" className="relative pt-28 pb-8 sm:pt-32">
      <div className="mx-auto max-w-[1200px] space-y-10 px-4 sm:px-6">
        <section className="relative">
          <MarbleBackdrop compact showAnnotations={false} />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onBackToChecker}
                className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 button-sm text-white transition-colors duration-300 hover:bg-white/20"
              >
                <ArrowLeft size={15} />
                <span>Back to checker</span>
              </button>

              <GlassButton variant="dark" size="sm" onClick={onLoadFcrnSample}>
                <span>Load FCRN sample batch</span>
              </GlassButton>
            </div>

            <div className="glass-panel flex flex-col gap-5 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[660px]">
                <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 caption-3 text-[var(--lavender-200)]">
                  <GlobeHemisphereWest size={14} weight="fill" />
                  Foreign Company Registration Number
                </span>
                <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl sm:leading-10">
                  Foreign company FCRN directory
                </h1>
                <p className="body-3 mt-2 text-[var(--lavender-200)]">
                  Companies incorporated outside India that establish a branch, liaison, or project office in India receive a 6 character FCRN instead of a 21 character CIN.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-3">
                <div className="glass-data-surface rounded-2xl px-5 py-3.5 text-center">
                  <p className="caption-4 text-[var(--text-muted)]">Valid FCRNs</p>
                  <p className="heading-4 font-mono-code text-[var(--success)]">{validCount}</p>
                </div>
                <div className="glass-data-surface rounded-2xl px-5 py-3.5 text-center">
                  <p className="caption-4 text-[var(--text-muted)]">Failed checks</p>
                  <p className="heading-4 font-mono-code text-[var(--error)]">{invalidCount}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Recognized FCRN entries" className="glass-card space-y-5 rounded-3xl p-4 sm:p-6 lg:p-8">
          <h2 className="heading-5 text-white">FCRN entries from your current batch</h2>

          {fcrnResults.length === 0 ? (
            <div className="glass-data-surface rounded-2xl p-8 text-center">
              <p className="title-3 text-[var(--text-primary)]">No FCRN entries in your current batch</p>
              <p className="body-6 mx-auto mt-1 max-w-[480px] text-[var(--text-muted)]">
                Paste a 6 character foreign company number such as F04662 on the checker page, or load our sample batch below.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <GlassButton variant="purple" size="md" onClick={onLoadFcrnSample}>
                  <span>Load sample FCRNs</span>
                </GlassButton>
                <GlassButton variant="light" size="md" onClick={onBackToChecker}>
                  <span>Return to checker</span>
                </GlassButton>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {fcrnResults.map((entry) => (
                <article
                  key={`fcrn-${entry.lineNumber}-${entry.normalized}`}
                  className="glass-data-surface space-y-3 rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="caption-4 font-mono-code text-[var(--text-muted)]">
                        Line {entry.lineNumber} · RoC Delhi central registry
                      </p>
                      <h3 className="heading-5 font-mono-code mt-0.5 text-[var(--text-primary)]">
                        {entry.normalized}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={entry.status} />
                      {entry.status === 'valid' && (
                        <a
                          href={`https://www.filesure.in/search?q=${encodeURIComponent(entry.normalized)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3 py-1 button-xsm text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--brand)] hover:text-[var(--brand-hover)]"
                        >
                          <span>Lookup on FileSure</span>
                          <ArrowSquareOut size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  <AnatomyRuler result={entry} />
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="glass-card grid gap-4 rounded-3xl p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
          <div className="glass-data-surface rounded-2xl p-6">
            <h2 className="heading-6 text-[var(--text-primary)]">FCRN structure and strict serial rules</h2>
            <p className="body-6 mt-2 text-[var(--text-secondary)]">
              Every valid FCRN starts with the uppercase prefix <strong className="font-mono-code">F</strong> followed by exactly five digits (total length 6). Under strict serial review, <strong className="font-mono-code">F00000</strong> is rejected as invalid.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="flex-1 rounded-xl border border-[var(--lavender-300)] bg-[var(--lavender-100)] p-3">
                <div className="caption-4 text-[var(--text-muted)]">Position 1</div>
                <div className="font-mono-code text-xl font-semibold text-[var(--brand-hover)]">F</div>
                <div className="caption-5 mt-1 text-[var(--text-primary)]">Foreign company flag</div>
              </div>
              <div className="flex-[2] rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-3">
                <div className="caption-4 text-[var(--text-muted)]">Positions 2 to 6</div>
                <div className="font-mono-code text-xl font-semibold text-[var(--text-primary)]">04662</div>
                <div className="caption-5 mt-1 text-[var(--text-primary)]">5 digit sequential serial (00001 to 99999)</div>
              </div>
            </div>
            <p className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 caption-2 text-[var(--text-secondary)]">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-[var(--brand)]" />
              <span>
                Unlike CINs, FCRNs do not encode listing status, industry NIC code, or incorporation year. All filings route through RoC Delhi / Central Registration Centre.
              </span>
            </p>
          </div>

          <div className="glass-data-surface rounded-2xl p-6">
            <h2 className="heading-6 text-[var(--text-primary)]">Key MCA forms for foreign companies</h2>
            <div className="mt-3 space-y-2">
              {STATUTORY_FORMS.map((item) => (
                <div key={item.form} className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-3">
                  <div className="font-mono-code body-4 text-[var(--brand-hover)]">{item.form}</div>
                  <p className="caption-2 mt-0.5 text-[var(--text-secondary)]">{item.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
