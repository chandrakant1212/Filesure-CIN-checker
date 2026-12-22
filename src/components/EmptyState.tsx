import { FileCsv, ShieldCheck } from '@phosphor-icons/react';
import { SAMPLE_BATCHES } from '../data/sampleBatches';
import { GlassButton } from './GlassButton';

interface EmptyStateProps {
  onLoadSample: (content: string) => void;
}

const DEMO_PARTS = [
  { label: 'Listing', value: 'L', note: 'Listed' },
  { label: 'NIC', value: '17110', note: 'Textiles' },
  { label: 'State', value: 'MH', note: 'Maharashtra' },
  { label: 'Year', value: '1973', note: '1973' },
  { label: 'Type', value: 'PLC', note: 'Public Ltd' },
  { label: 'Serial', value: '019786', note: 'RoC seq' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Paste or upload', desc: 'Drop a .txt or .csv list or type one identifier per line.' },
  { step: '02', title: 'Strict validation', desc: 'Checks 2026 RoC codes, NIC eras, OPC years, and all zero serials.' },
  { step: '03', title: 'Fix and export', desc: 'Apply single click fixes and download formula safe CSV or JSON.' },
];

export function EmptyState({ onLoadSample }: EmptyStateProps) {
  return (
    <section
      aria-label="Getting started"
      className="glass-data-surface rounded-2xl p-6 sm:p-8"
    >
      <div className="mx-auto max-w-[820px] text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lavender-300)] bg-[var(--lavender-100)] px-3 py-1 caption-3 text-[var(--brand-hover)]">
          <ShieldCheck size={14} weight="fill" />
          100% browser private processing
        </div>
        <h2 className="heading-5 mt-3 text-[var(--text-primary)]">
          Decode every character with zero guesswork
        </h2>
        <p className="body-6 mx-auto mt-2 max-w-[560px] text-[var(--text-secondary)]">
          Load a verified sample pack below to inspect live decoding across companies, 2026 RoC splits, LLPINs, and FCRNs.
        </p>

        {/* Mini 3-step visual flow */}
        <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-1)] p-4"
            >
              <span className="font-mono-code caption-3 text-[var(--brand)]">{item.step}</span>
              <h3 className="title-4 mt-1 text-[var(--text-primary)]">{item.title}</h3>
              <p className="caption-5 mt-1 text-[var(--text-muted)]">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Example CIN anatomy preview */}
        <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-1)] p-4 text-left">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="caption-3 text-[var(--text-muted)]">Example CIN anatomy (21 characters)</span>
            <span className="font-mono-code caption-4 text-[var(--brand-hover)]">L17110MH1973PLC019786</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
            {DEMO_PARTS.map((part) => (
              <div
                key={part.label}
                className="rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-center"
              >
                <div className="caption-5 text-[var(--text-muted)]">{part.label}</div>
                <div className="font-mono-code mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {part.value}
                </div>
                <div className="caption-5 text-[var(--brand)]">{part.note}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <GlassButton
            variant="purple"
            size="md"
            onClick={() => onLoadSample(SAMPLE_BATCHES[0]!.content)}
          >
            <span>Load mixed real batch</span>
          </GlassButton>
          <GlassButton
            variant="light"
            size="md"
            onClick={() => onLoadSample(SAMPLE_BATCHES[1]!.content)}
          >
            <span>Try tricky edge cases</span>
          </GlassButton>
          <span className="inline-flex items-center gap-1.5 px-2 caption-4 text-[var(--text-muted)]">
            <FileCsv size={15} />
            Supports .txt and .csv upload
          </span>
        </div>
      </div>
    </section>
  );
}
