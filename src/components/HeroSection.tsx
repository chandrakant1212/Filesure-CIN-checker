import { ArrowDown, ShieldCheck } from '@phosphor-icons/react';
import { HeroSearchPanel } from './HeroSearchPanel';
import { MarbleBackdrop } from './MarbleBackdrop';

interface HeroSectionProps {
  onSendToBulk: (text: string) => void;
  onOpenFcrnPage: () => void;
  onScrollToWorkspace: () => void;
}

export function HeroSection({
  onSendToBulk,
  onOpenFcrnPage,
  onScrollToWorkspace,
}: HeroSectionProps) {
  return (
    <section
      aria-label="CIN, LLPIN, and FCRN quick checker"
      className="relative flex min-h-[560px] items-center pt-28 pb-16 sm:min-h-[620px] sm:pt-32 sm:pb-20 lg:min-h-[660px]"
    >
      <MarbleBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 text-center sm:px-6">
        <div className="motion-enter">
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 caption-3 text-[var(--lavender-200)]">
            <ShieldCheck size={14} weight="fill" className="text-[var(--lavender-300)]" />
            2026 RoC codes and strict serial review
          </span>

          <h1
            className="mx-auto mt-5 max-w-[680px] text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl sm:leading-none lg:text-6xl lg:leading-none"
            style={{ textShadow: '0 4px 28px rgba(10, 4, 24, 0.50)' }}
          >
            <span className="block">Check any Indian</span>
            <span className="hero-gradient-text mt-1 block">CIN, LLPIN, or FCRN</span>
          </h1>

          <p
            className="body-3 mx-auto mt-4 max-w-[560px] text-[var(--lavender-200)] sm:text-lg sm:leading-7"
            style={{ textShadow: '0 2px 16px rgba(10, 4, 24, 0.55)' }}
          >
            Built for CAs, lawyers, and founders. Validate a list in seconds and see exact errors,
            state and RoC codes.
          </p>
        </div>

        <div className="motion-enter" style={{ animationDelay: '90ms' }}>
          <HeroSearchPanel onSendToBulk={onSendToBulk} onOpenFcrnPage={onOpenFcrnPage} />
        </div>

        <div className="motion-enter mt-7" style={{ animationDelay: '160ms' }}>
          <button
            type="button"
            onClick={onScrollToWorkspace}
            className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 caption-2 text-[var(--lavender-200)] transition-colors duration-300 hover:bg-white/20 hover:text-white"
          >
            <span>Or paste a bulk list or upload CSV below</span>
            <ArrowDown size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
