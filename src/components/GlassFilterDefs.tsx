/**
 * Hidden global SVG refraction filter definition for liquid/crystal glass buttons.
 * Uses a neutral-center radial red/green displacement map encoded as a data URI
 * so rims subtly refract while the button interior stays crisp and legible.
 */
const REFRACTION_MAP_URI = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80" preserveAspectRatio="none">
    <defs>
      <linearGradient id="rx" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgb(235,128,128)"/>
        <stop offset="18%" stop-color="rgb(128,128,128)"/>
        <stop offset="82%" stop-color="rgb(128,128,128)"/>
        <stop offset="100%" stop-color="rgb(20,128,128)"/>
      </linearGradient>
      <linearGradient id="gy" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgb(128,235,128)" stop-opacity="0.55"/>
        <stop offset="30%" stop-color="rgb(128,128,128)" stop-opacity="0.55"/>
        <stop offset="70%" stop-color="rgb(128,128,128)" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="rgb(128,20,128)" stop-opacity="0.55"/>
      </linearGradient>
    </defs>
    <rect width="200" height="80" fill="url(#rx)"/>
    <rect width="200" height="80" fill="url(#gy)"/>
  </svg>`
)}`;

export function GlassFilterDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        <filter
          id="glass"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          primitiveUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={REFRACTION_MAP_URI}
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            preserveAspectRatio="none"
            result="map"
          />
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.012" result="blur" />
          <feDisplacementMap
            id="disp"
            in="blur"
            in2="map"
            scale="0.045"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
