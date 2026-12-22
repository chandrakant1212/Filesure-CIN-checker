import { FileText, GithubLogo, GlobeHemisphereWest, ShieldCheck } from '@phosphor-icons/react';
import { GlassButton } from './GlassButton';
import type { AppRoute } from './Header';

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

/**
 * Scrollable footer rendered transparently over the single stationary global
 * background. Intentionally contains NO separate background image layer.
 */
export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="resources" className="relative scroll-mt-24 pt-10 pb-10 text-white sm:pt-16 sm:pb-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="glass-footer rounded-3xl p-6 sm:p-10">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Left column: Brand, description, crystal glass buttons, social links */}
            <div className="md:col-span-5">
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="#FFFFFF" />
                  <rect x="7" y="8" width="5" height="16" rx="1.5" fill="#12092A" />
                  <rect x="14" y="8" width="11" height="4.5" rx="1.5" fill="#12092A" />
                  <rect x="14" y="14.5" width="7.5" height="4.5" rx="1.5" fill="#7441A0" />
                  <rect x="23" y="14.5" width="2" height="9.5" rx="1" fill="#7441A0" />
                </svg>
                <span className="text-lg font-semibold tracking-wide text-white">FILESURE</span>
                <span className="text-lg font-medium text-[var(--lavender-400)]">CIN Checker</span>
              </div>

              <p className="body-6 mt-4 max-w-[360px]" style={{ color: 'var(--footer-ink-muted)' }}>
                Validate and decode Indian CINs, LLPINs, and FCRNs privately in your browser with
                strict serial and 2026 RoC jurisdiction checks.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <GlassButton variant="dark" size="sm" onClick={() => onNavigate('fcrn')}>
                  <GlobeHemisphereWest size={15} />
                  <span>Open FCRN Info</span>
                </GlassButton>
                <GlassButton variant="dark" size="sm" onClick={() => onNavigate('checker', 'reference')}>
                  <FileText size={15} />
                  <span>Format guide</span>
                </GlassButton>
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="https://www.filesure.in"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="FileSure website"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(232,216,250,0.24)] bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
                >
                  <GlobeHemisphereWest size={17} />
                </a>
                <a
                  href="https://www.mca.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="MCA official portal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(232,216,250,0.24)] bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
                >
                  <ShieldCheck size={17} />
                </a>
                <a
                  href="https://github.com/chandrakant1212/Filesure-CIN-checker"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub repository"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(232,216,250,0.24)] bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
                >
                  <GithubLogo size={17} />
                </a>
              </div>
            </div>

            {/* Columns 2 to 4: Tool, Reference, Resources */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:pl-8">
              <div>
                <h3 className="title-4 text-white">Tool</h3>
                <ul className="mt-3.5 space-y-2.5 body-6" style={{ color: 'var(--footer-ink-muted)' }}>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('checker')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      CIN and LLPIN checker
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('fcrn')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      Foreign company FCRN
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('checker', 'reference')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      Format reference
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="title-4 text-white">Reference</h3>
                <ul className="mt-3.5 space-y-2.5 body-6" style={{ color: 'var(--footer-ink-muted)' }}>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('checker', 'reference')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      2026 RoC state codes
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('checker', 'reference')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      Company type codes
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('checker', 'reference')}
                      className="cursor-pointer text-left transition-colors duration-300 hover:text-white"
                    >
                      NIC 2004 vs 2008
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="title-4 text-white">Resources</h3>
                <ul className="mt-3.5 space-y-2.5 body-6" style={{ color: 'var(--footer-ink-muted)' }}>
                  <li>
                    <a
                      href="https://www.filesure.in"
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      FileSure platform
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html"
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors duration-300 hover:text-white"
                    >
                      MCA master data
                    </a>
                  </li>
                  <li style={{ color: 'var(--footer-ink-dim)' }}>
                    Client side only · No tracking
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className="mt-10 flex flex-col gap-2 border-t pt-5 caption-2 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: 'rgba(232,216,250,0.22)', color: 'var(--footer-ink-muted)' }}
          >
            <span>Checks format and encoded fields locally. Always confirm live status on MCA.</span>
            <span className="font-mono-code">CIN Checker · 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
