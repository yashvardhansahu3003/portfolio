import AuroraCanvas from './AuroraCanvas';

/**
 * Linearly interpolates between two [r, g, b] color arrays.
 */
function lerpRgb(c1, c2, t) {
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * t);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * t);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Evaluates a multi-stop [t, [r,g,b]] color curve at progress p in [0, 1].
 */
function samplePalette(stops, p) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < stops.length - 1; i += 1) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (clamped >= t0 && clamped <= t1) {
      const localT = t1 === t0 ? 0 : (clamped - t0) / (t1 - t0);
      return lerpRgb(c0, c1, localT);
    }
  }
  const last = stops[stops.length - 1][1];
  return `rgb(${last[0]}, ${last[1]}, ${last[2]})`;
}

// Light Theme: White Morning -> Midday -> Golden Sunset -> Evening Twilight
const LIGHT_TOP_STOPS = [
  [0.0, [255, 255, 255]],   // Pure bright white morning
  [0.35, [224, 242, 254]],  // Crisp morning sky blue
  [0.68, [254, 215, 170]],  // Warm golden sunset upper sky
  [1.0, [30, 41, 59]],      // Evening twilight slate
];

const LIGHT_MID_STOPS = [
  [0.0, [240, 249, 255]],   // Soft frost white
  [0.35, [254, 249, 195]],  // Warm midday sunlight
  [0.68, [253, 186, 116]],  // Sunset amber
  [1.0, [51, 65, 85]],      // Evening slate-indigo
];

const LIGHT_BOT_STOPS = [
  [0.0, [224, 242, 254]],   // Morning horizon
  [0.35, [254, 240, 138]],  // Sunny horizon
  [0.68, [251, 146, 60]],   // Sunset orange glow
  [1.0, [15, 23, 42]],      // Deep evening horizon behind snowbank
];

// Dark Theme: Evening Dusk -> Late Polar Twilight -> Deep Midnight
const DARK_TOP_STOPS = [
  [0.0, [30, 27, 75]],      // Evening indigo sky
  [0.45, [15, 23, 42]],     // Late evening slate-navy
  [1.0, [3, 7, 18]],        // Deep midnight sky
];

const DARK_MID_STOPS = [
  [0.0, [49, 46, 129]],     // Dusk violet-indigo
  [0.45, [28, 37, 65]],     // Polar night #1C2541
  [1.0, [7, 13, 29]],       // Deep Christmas night #070D1D
];

const DARK_BOT_STOPS = [
  [0.0, [76, 29, 89]],      // Subtle evening dusk horizon glow
  [0.45, [17, 24, 39]],     // Deepening night horizon
  [1.0, [11, 19, 43]],      // Midnight polar horizon #0B132B
];

const STARS = [
  { x: '8%', y: '14%', s: 2 },
  { x: '18%', y: '24%', s: 1.5 },
  { x: '29%', y: '10%', s: 2.5 },
  { x: '42%', y: '19%', s: 1.5 },
  { x: '56%', y: '12%', s: 2 },
  { x: '68%', y: '22%', s: 1.5 },
  { x: '77%', y: '11%', s: 2.5 },
  { x: '89%', y: '18%', s: 2 },
  { x: '14%', y: '42%', s: 1.5 },
  { x: '35%', y: '36%', s: 2 },
  { x: '63%', y: '38%', s: 1.5 },
  { x: '84%', y: '44%', s: 2 },
];

/**
 * Scroll-driven sky backdrop:
 * - Light theme: White Morning Sun -> Afternoon -> Golden Sunset -> Evening
 * - Dark theme: Evening Dusk -> Polar Twilight -> Starry Midnight Moon
 */
export default function SkyBackdrop({ theme, scrollProgress }) {
  const isDark = theme === 'dark';

  const topColor = samplePalette(
    isDark ? DARK_TOP_STOPS : LIGHT_TOP_STOPS,
    scrollProgress
  );
  const midColor = samplePalette(
    isDark ? DARK_MID_STOPS : LIGHT_MID_STOPS,
    scrollProgress
  );
  const botColor = samplePalette(
    isDark ? DARK_BOT_STOPS : LIGHT_BOT_STOPS,
    scrollProgress
  );

  // Sun position in Light theme: high bright morning sun -> descending setting sun
  const sunTopPercent = 12 + scrollProgress * 66; // 12% -> 78%
  const sunRightPercent = 10 + scrollProgress * 18; // 10% -> 28%
  const sunColor =
    scrollProgress < 0.45
      ? '#FDE047'
      : scrollProgress < 0.78
      ? '#FB923C'
      : '#F97316';
  const sunOpacity = isDark
    ? Math.max(0, 0.55 - scrollProgress * 0.9) // fading evening dusk glow in dark mode
    : Math.max(0.25, 1 - Math.max(0, scrollProgress - 0.78) * 3.2);

  // Moon rises cleanly in Dark theme (and subtly emerges at very end of Light evening)
  const moonOpacity = isDark
    ? Math.min(1, 0.55 + scrollProgress * 0.45)
    : Math.max(0, (scrollProgress - 0.78) * 3.6);
  const moonTopPercent = isDark
    ? 14 - scrollProgress * 4 // visible in upper evening sky and stays high through midnight
    : 18;

  const starsOpacity = isDark
    ? Math.min(0.85, 0.2 + scrollProgress * 0.75)
    : Math.max(0, (scrollProgress - 0.72) * 2.5);

  // Aurora Borealis appears smoothly wherever the sky is dark:
  // - Dark theme: softly present in evening dusk (0.62) -> vivid in deep midnight (1.0)
  // - Light theme: hidden during bright day/sunset, fades in smoothly as evening darkens
  const auroraIntensity = isDark
    ? Math.min(1, 0.78 + scrollProgress * 0.22)
    : Math.max(0, Math.min(0.92, (scrollProgress - 0.66) * 2.8));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-200"
      style={{
        background: `linear-gradient(180deg, ${topColor} 0%, ${midColor} 52%, ${botColor} 100%)`,
      }}
    >
      {/* Arctic Aurora Borealis curtains in dark sky regions */}
      <AuroraCanvas intensity={auroraIntensity} />

      {/* Twinkling evening / night stars */}
      {starsOpacity > 0.02 && (
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: starsOpacity }}
        >
          {STARS.map((star, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#F8FAFC]"
              style={{
                left: star.x,
                top: star.y,
                width: `${star.s}px`,
                height: `${star.s}px`,
                boxShadow: '0 0 8px rgba(248, 250, 252, 0.85)',
              }}
            />
          ))}
        </div>
      )}

      {/* Morning / Setting Sun */}
      {sunOpacity > 0.02 && (
        <div
          className="absolute transition-all duration-150 ease-out"
          style={{
            top: isDark ? `${62 + scrollProgress * 25}%` : `${sunTopPercent}%`,
            right: isDark ? '14%' : `${sunRightPercent}%`,
            opacity: sunOpacity,
          }}
        >
          <div
            className="h-24 w-24 rounded-full blur-2xl sm:h-32 sm:w-32"
            style={{
              backgroundColor: isDark ? '#FB7185' : sunColor,
              opacity: isDark ? 0.45 : 0.65,
            }}
          />
          {!isDark && (
            <div
              className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-16 sm:w-16"
              style={{
                background:
                  scrollProgress < 0.35
                    ? 'radial-gradient(circle, #FFFFFF 0%, #FEF08A 65%, #FDE047 100%)'
                    : 'radial-gradient(circle, #FEF3C7 0%, #FDBA74 55%, #F97316 100%)',
                boxShadow: `0 0 45px ${sunColor}`,
              }}
            />
          )}
        </div>
      )}

      {/* Crescent Moon (Evening -> Night) */}
      {moonOpacity > 0.02 && (
        <div
          className="absolute right-[4%] transition-all duration-300 sm:right-[6%]"
          style={{
            top: `${moonTopPercent}%`,
            opacity: moonOpacity,
          }}
        >
          <div className="relative h-14 w-14 rounded-full bg-[#FEF9C3]/20 blur-xl" />
          <svg
            viewBox="0 0 48 48"
            className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_16px_rgba(254,249,195,0.65)]"
          >
            <path
              d="M31 6a16 16 0 1 0 11 27.5A13.5 13.5 0 0 1 31 6z"
              fill="#FEF9C3"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
