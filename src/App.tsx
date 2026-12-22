import { ShieldCheck } from '@phosphor-icons/react';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { FcrnPage } from './components/FcrnPage';
import { Footer } from './components/Footer';
import { GlassFilterDefs } from './components/GlassFilterDefs';
import { GlobalBackground } from './components/GlobalBackground';
import { type AppRoute, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InputPanel } from './components/InputPanel';
import { ReferenceSection } from './components/ReferenceSection';
import { ResultsTable } from './components/ResultsTable';
import { ResultsToolbar } from './components/ResultsToolbar';
import { type FilterKey, SummaryStrip } from './components/SummaryStrip';
import { TaglineReveal } from './components/TaglineReveal';
import { SAMPLE_BATCHES } from './data/sampleBatches';
import type { ImportedFileSummary } from './lib/importFile';
import { parseBatch } from './lib/parseBatch';

function readInitialRoute(): AppRoute {
  if (typeof window !== 'undefined' && window.location.pathname.startsWith('/fcrn')) {
    return 'fcrn';
  }
  return 'checker';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [rawInput, setRawInput] = useState('');
  const [submittedInput, setSubmittedInput] = useState('');
  const [uploadedMeta, setUploadedMeta] = useState<ImportedFileSummary | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Defer parsing while typing huge lists so textarea input stays instant
  const deferredInput = useDeferredValue(rawInput);
  const rawLineCount = useMemo(
    () => (rawInput.trim() === '' ? 0 : rawInput.split(/\r\n|\n|\r/).filter((l) => l.trim() !== '').length),
    [rawInput]
  );

  const effectiveInput = rawLineCount > 5000 ? submittedInput : deferredInput;

  useEffect(() => {
    if (rawLineCount <= 5000) {
      setSubmittedInput(rawInput);
    }
  }, [rawInput, rawLineCount]);

  useEffect(() => {
    const onPopState = () => setRoute(readInitialRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const parsedBatch = useMemo(() => parseBatch(effectiveInput), [effectiveInput]);

  const fcrnResults = useMemo(
    () => parsedBatch.results.filter((r) => r.entityKind === 'foreign_company'),
    [parsedBatch.results]
  );

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return parsedBatch.results.filter((row) => {
      if (activeFilter === 'valid' && row.status !== 'valid') return false;
      if (activeFilter === 'warning' && row.status !== 'warning') return false;
      if (activeFilter === 'invalid' && row.status !== 'invalid') return false;
      if (activeFilter === 'company' && row.entityKind !== 'company') return false;
      if (activeFilter === 'llp' && row.entityKind !== 'llp') return false;
      if (activeFilter === 'foreign_company' && row.entityKind !== 'foreign_company') return false;
      if (activeFilter === 'duplicate' && row.duplicateOfLine === null) return false;

      if (!q) return true;
      const hay = [
        row.normalized,
        row.rawInput,
        row.entityLabel,
        row.listingStatus,
        row.stateName,
        row.stateCode ?? '',
        row.rocOffice ?? '',
        row.incorporationYear ?? '',
        row.companyTypeLabel,
        row.companyTypeCode ?? '',
        row.industryCode ?? '',
        row.industryDescription,
        ...row.diagnostics.map((d) => d.message),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [parsedBatch.results, activeFilter, searchQuery]);

  const navigate = (nextRoute: AppRoute, hash?: string) => {
    setRoute(nextRoute);
    const targetPath = nextRoute === 'fcrn' ? '/fcrn' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', hash ? `${targetPath}#${hash}` : targetPath);
    }
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleApplyFix = (lineNumber: number, fixedValue: string) => {
    const lines = rawInput.split(/\r\n|\n|\r/);
    const idx = lineNumber - 1;
    if (idx < 0 || idx >= lines.length) return;
    lines[idx] = fixedValue;
    const next = lines.join('\n');
    setRawInput(next);
    setSubmittedInput(next);
  };

  const handleSendToBulk = (content: string) => {
    setUploadedMeta(null);
    setActiveFilter('all');
    setSearchQuery('');
    setRawInput(content);
    setSubmittedInput(content);
  };

  const handleClear = () => {
    setRawInput('');
    setSubmittedInput('');
    setActiveFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="relative min-h-screen text-[var(--text-body)]">
      {/* One permanent stationary background layer outside all scrollable sections */}
      <GlobalBackground />
      <GlassFilterDefs />

      <a href="#main-content" className="skip-link button-sm">
        Skip to content
      </a>

      {/* Fixed glass navigation bar */}
      <Header route={route} fcrnCount={fcrnResults.length} onNavigate={navigate} />

      {/* Scrollable foreground content layer gliding smoothly over the fixed background */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex-1">
          {route === 'fcrn' ? (
            <FcrnPage
              fcrnResults={fcrnResults}
              onBackToChecker={() => navigate('checker')}
              onLoadFcrnSample={() => {
                handleSendToBulk(SAMPLE_BATCHES[2]!.content);
                navigate('fcrn');
              }}
            />
          ) : (
            <>
              <HeroSection
                onSendToBulk={handleSendToBulk}
                onOpenFcrnPage={() => navigate('fcrn')}
                onScrollToWorkspace={() =>
                  document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' })
                }
              />

              <main
                id="main-content"
                className="mx-auto max-w-[1200px] space-y-12 px-4 pt-4 pb-8 sm:px-6 sm:pt-6"
              >
                {/* Bulk Checker inside dark translucent purple glass shell with crisp light data surfaces */}
                <section
                  id="workspace"
                  aria-label="Bulk checker workspace"
                  className="glass-card scroll-mt-24 space-y-5 rounded-3xl p-4 sm:p-6 lg:p-8"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="heading-4 text-white">Bulk checker</h2>
                      <p className="body-6 mt-1 text-[var(--lavender-200)]">
                        Paste lists, upload .txt or .csv exports, inspect segment breakdowns, and export clean results.
                      </p>
                    </div>
                    <span className="glass-pill inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 caption-4 text-[var(--lavender-200)] sm:self-auto">
                      <ShieldCheck size={14} weight="fill" className="text-[var(--lavender-300)]" />
                      Strict serial, OPC, and NPL rules
                    </span>
                  </div>

                  <InputPanel
                    value={rawInput}
                    lineCount={rawLineCount}
                    isLargeBatch={rawLineCount > 5000}
                    uploadedMeta={uploadedMeta}
                    onChange={setRawInput}
                    onUploadMeta={setUploadedMeta}
                    onCheckNow={() => setSubmittedInput(rawInput)}
                    onClear={handleClear}
                  />

                  {parsedBatch.results.length === 0 ? (
                    <EmptyState onLoadSample={handleSendToBulk} />
                  ) : (
                    <div className="space-y-4">
                      <SummaryStrip
                        summary={parsedBatch.summary}
                        activeFilter={activeFilter}
                        onSelectFilter={setActiveFilter}
                        onOpenFcrnPage={() => navigate('fcrn')}
                      />

                      <ResultsToolbar
                        results={parsedBatch.results}
                        filteredResults={filteredResults}
                        summary={parsedBatch.summary}
                        activeFilter={activeFilter}
                        searchQuery={searchQuery}
                        onFilterChange={setActiveFilter}
                        onSearchChange={setSearchQuery}
                      />

                      <ResultsTable
                        results={filteredResults}
                        onApplyFix={handleApplyFix}
                        onOpenFcrnPage={() => navigate('fcrn')}
                      />
                    </div>
                  )}
                </section>

                <ReferenceSection />

                <TaglineReveal />
              </main>
            </>
          )}
        </div>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
}

export default App;
