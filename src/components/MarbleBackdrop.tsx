export interface HeroAnnotation {
  id: string;
  label: string;
  value: string;
  positionClass: string;
  delay: string;
}

/**
 * Every decorative identifier below is a real, verified valid MCA code
 * checked automatically inside src/lib/__tests__/heroIntegration.test.ts.
 */
export const HERO_ANNOTATIONS: HeroAnnotation[] = [
  {
    id: 'cin-reliance',
    label: 'CIN',
    value: 'L17110MH1973PLC019786',
    positionClass: 'top-24 right-5 lg:right-12',
    delay: '0s',
  },
  {
    id: 'llpin-aai',
    label: 'LLPIN',
    value: 'AAI-2736',
    positionClass: 'top-44 left-5 lg:left-12',
    delay: '1.6s',
  },
  {
    id: 'fcrn-valid',
    label: 'FCRN',
    value: 'F04662',
    positionClass: 'bottom-28 right-6 lg:right-14',
    delay: '3s',
  },
  {
    id: 'roc-cities',
    label: 'ROC',
    value: 'MUMBAI | DELHI',
    positionClass: 'bottom-20 left-6 lg:left-12',
    delay: '2.2s',
  },
  {
    id: 'entity-classes',
    label: 'MCA',
    value: 'PLC | PTC | OPC | LLP',
    positionClass: 'top-28 left-6 xl:left-[12%] hidden xl:inline-flex',
    delay: '3.8s',
  },
];

interface MarbleBackdropProps {
  compact?: boolean;
  showAnnotations?: boolean;
}

/**
 * Transparent hero overlay providing a subtle readability scrim and verified
 * floating MCA technical annotations directly over the stationary global background.
 * Intentionally renders NO competing opaque or scrolling background image.
 */
export function MarbleBackdrop({ compact = false, showAnnotations = true }: MarbleBackdropProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Gentle radial scrim keeps hero headline crisp against bright sky highlights */}
      <div
        className="absolute inset-0"
        style={{
          background: compact
            ? 'radial-gradient(ellipse 80% 70% at 50% 48%, rgba(16, 8, 36, 0.42) 0%, rgba(16, 8, 36, 0) 100%)'
            : 'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(16, 8, 36, 0.56) 0%, rgba(16, 8, 36, 0.24) 55%, rgba(16, 8, 36, 0) 100%)',
        }}
      />

      {/* Restrained geometric dot matrices on outer desktop margins */}
      {!compact && (
        <>
          <div className="dot-grid absolute top-28 left-6 hidden h-24 w-24 opacity-40 lg:block" />
          <div className="dot-grid absolute right-8 bottom-32 hidden h-24 w-24 opacity-40 lg:block" />
        </>
      )}

      {/* Low-opacity technical MCA annotations (hidden below 768px for mobile clarity) */}
      {showAnnotations &&
        HERO_ANNOTATIONS.map((item) => (
          <div
            key={item.id}
            style={{ animationDelay: item.delay }}
            className={`float-code absolute hidden items-center gap-1.5 rounded-md border border-[rgba(232,216,250,0.22)] bg-[rgba(18,9,38,0.34)] px-2.5 py-1 font-mono-code text-[11px] tracking-wider text-[rgba(232,216,250,0.68)] backdrop-blur-xs md:inline-flex ${item.positionClass}`}
          >
            <span className="text-[rgba(184,141,229,0.88)]">{item.label}</span>
            <span>{item.value}</span>
          </div>
        ))}
    </div>
  );
}
