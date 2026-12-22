/**
 * Centralized path for the global stationary background image.
 * Swapping in a higher-resolution version (e.g. 1920x1200+) requires only
 * replacing this file in public/images/ with zero component code changes.
 */
export const GLOBAL_BACKGROUND_SRC = '/images/footer-landscape.webp';

/**
 * Single root-level stationary background layer rendered outside all scrollable
 * page sections and routes. Uses inset: 0 without explicit vh/dvh height math
 * to prevent mobile browser URL-bar jumps, and applies zero scroll transforms,
 * parallax, scaling, or animation to the primary artwork.
 */
export function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      data-testid="global-background"
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden bg-[#12092a] select-none"
      style={{ contain: 'layout paint' }}
    >
      {/* Layer 1: Blurred, darkened full-viewport extension using the exact same image */}
      <img
        src={GLOBAL_BACKGROUND_SRC}
        alt=""
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-55 blur-2xl"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(14, 7, 34, 0.36)' }}
      />

      {/* Layer 2: Primary stationary artwork — flex-centered w-full h-auto on mobile so edge mask feathers exact image borders with zero transform */}
      <img
        src={GLOBAL_BACKGROUND_SRC}
        data-testid="global-background-primary"
        alt=""
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className="global-bg-primary relative h-auto max-h-full w-full object-contain sm:absolute sm:inset-0 sm:h-full sm:w-full sm:object-cover sm:object-[50%_58%]"
      />

      {/* Layer 3: Subtle dark-purple atmospheric readability overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16, 8, 38, 0.34) 0%, rgba(20, 10, 46, 0.28) 46%, rgba(14, 7, 32, 0.54) 100%)',
        }}
      />
    </div>
  );
}
