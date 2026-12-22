import { Check, FileCsv, Trash, UploadSimple } from '@phosphor-icons/react';
import { type DragEvent, useRef, useState } from 'react';
import { SAMPLE_BATCHES } from '../data/sampleBatches';
import { type ImportedFileSummary, parseUploadedFileContent } from '../lib/importFile';
import { GlassButton } from './GlassButton';

interface InputPanelProps {
  value: string;
  lineCount: number;
  isLargeBatch: boolean;
  uploadedMeta: ImportedFileSummary | null;
  onChange: (next: string) => void;
  onUploadMeta: (meta: ImportedFileSummary | null) => void;
  onCheckNow: () => void;
  onClear: () => void;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export function InputPanel({
  value,
  lineCount,
  isLargeBatch,
  uploadedMeta,
  onChange,
  onUploadMeta,
  onCheckNow,
  onClear,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setFileError(null);
    const lower = file.name.toLowerCase();
    if (!lower.endsWith('.txt') && !lower.endsWith('.csv')) {
      setFileError('Only .txt and .csv files are supported. Choose a plain text or CSV export.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setFileError('Upload failed. The file is over 10 MB.');
      return;
    }
    try {
      const content = await file.text();
      const summary = parseUploadedFileContent(content, file.name);
      if (summary.lineCount === 0) {
        setFileError('The uploaded file did not contain any non empty rows.');
        return;
      }
      onUploadMeta(summary);
      onChange(summary.text);
    } catch {
      setFileError('Could not read the selected file. Check that it uses UTF 8 text encoding.');
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  return (
    <section
      aria-label="Bulk identifier input"
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setDragActive(false);
        }
      }}
      onDrop={handleDrop}
      className={`glass-data-surface rounded-2xl p-4 transition-colors duration-300 sm:p-6 ${
        dragActive ? 'border-[var(--brand)] bg-[var(--lavender-100)]' : ''
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <label htmlFor="identifier-input" className="title-3 text-[var(--text-primary)]">
            Paste a list of CINs, LLPINs, or FCRNs
          </label>
          <p className="caption-2 text-[var(--text-muted)]">
            One per line, or drop a .txt or .csv export here. Checks stay strictly inside your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.csv,text/plain,text/csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleFile(file);
              e.target.value = '';
            }}
          />

          <GlassButton
            variant="light"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadSimple size={15} weight="bold" />
            <span>Upload .txt or .csv</span>
          </GlassButton>

          {value.trim().length > 0 && (
            <button
              type="button"
              onClick={() => {
                setFileError(null);
                onUploadMeta(null);
                onClear();
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3 py-2 button-sm text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--error-border)] hover:bg-[var(--error-tint)] hover:text-[var(--error)]"
            >
              <Trash size={15} />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <textarea
          id="identifier-input"
          value={value}
          onChange={(e) => {
            setFileError(null);
            if (uploadedMeta) onUploadMeta(null);
            onChange(e.target.value);
          }}
          rows={6}
          spellCheck={false}
          autoCapitalize="characters"
          autoCorrect="off"
          placeholder={`L17110MH1973PLC019786\nU62013MH2023PTC411571\nAAI-2736\nF04662`}
          className="font-mono-code purple-focus-ring w-full resize-y rounded-xl border border-[var(--border-input)] bg-[var(--surface-1)] p-3 text-sm leading-6 text-[var(--text-primary)] placeholder:text-[#9892a6] transition-all duration-300 focus:bg-white focus:outline-none"
        />
        {dragActive && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl border border-dashed border-[var(--brand)] bg-[var(--lavender-100)]/92">
            <span className="inline-flex items-center gap-2 title-3 text-[var(--brand-hover)]">
              <FileCsv size={22} weight="duotone" />
              Drop your .txt or .csv file to load entries
            </span>
          </div>
        )}
      </div>

      {fileError && (
        <p role="alert" className="mt-2 rounded-lg border border-[var(--error-border)] bg-[var(--error-tint)] px-3 py-2 caption-1 text-[var(--error)]">
          {fileError}
        </p>
      )}

      {uploadedMeta && !fileError && (
        <p className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-lg border border-[var(--success-border)] bg-[var(--success-tint)] px-3 py-2 caption-1 text-[var(--success)]">
          <Check size={14} weight="bold" />
          <span>
            Loaded <strong>{uploadedMeta.lineCount.toLocaleString('en-IN')}</strong> rows from{' '}
            <span className="font-mono-code">{uploadedMeta.sourceName}</span>
            {uploadedMeta.mode === 'csv' && uploadedMeta.detectedColumn
              ? ` (column: ${uploadedMeta.detectedColumn}${uploadedMeta.skippedHeader ? ', header skipped' : ''})`
              : ''}
            .
          </span>
        </p>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="caption-4 text-[var(--text-muted)]">Try sample:</span>
          {SAMPLE_BATCHES.map((batch) => (
            <button
              key={batch.id}
              type="button"
              onClick={() => {
                setFileError(null);
                onUploadMeta(null);
                onChange(batch.content);
              }}
              title={batch.description}
              className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 caption-4 text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--lavender-400)] hover:bg-[var(--lavender-100)] hover:text-[var(--brand-hover)]"
            >
              {batch.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="caption-4 font-mono-code text-[var(--text-muted)]">
            {lineCount.toLocaleString('en-IN')} {lineCount === 1 ? 'line' : 'lines'}
            {isLargeBatch ? ' · large batch mode' : ''}
          </span>
          <GlassButton variant="purple" size="md" onClick={onCheckNow}>
            <span>Check numbers</span>
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
