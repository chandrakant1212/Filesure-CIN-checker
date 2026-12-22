import { useEffect, useRef, useState } from 'react';

const WORDS = [
  'Built',
  'for',
  'real',
  'compliance',
  'reviews:',
  'every',
  'character',
  'verified',
  'privately',
  'inside',
  'your',
  'browser.',
];

/**
 * Restrained scroll-activated tagline reveal (B11):
 * Words illuminate in reading order via IntersectionObserver and render at full
 * color immediately when prefers-reduced-motion is enabled.
 */
export function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActiveCount(WORDS.length);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setActiveCount(WORDS.length);
      return;
    }

    const timerIds: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        WORDS.forEach((_, idx) => {
          const id = window.setTimeout(() => {
            setActiveCount((prev) => Math.max(prev, idx + 1));
          }, idx * 70);
          timerIds.push(id);
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timerIds.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Precision and privacy statement"
      className="mx-auto max-w-[1200px] px-4 py-12 text-center sm:px-6 sm:py-16"
    >
      <p
        className="mx-auto max-w-[680px] text-2xl leading-8 font-semibold tracking-tight sm:text-4xl sm:leading-10"
        style={{ textShadow: '0 4px 24px rgba(10, 4, 24, 0.55)' }}
      >
        {WORDS.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block transition-opacity duration-500"
            style={{
              marginRight: '0.28em',
              color: '#f5eeff',
              opacity: index < activeCount ? 1 : 0.28,
              transitionTimingFunction: 'var(--ease-weighted)',
            }}
          >
            {word}
          </span>
        ))}
      </p>
    </section>
  );
}
