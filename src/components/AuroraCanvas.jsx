import { useEffect, useRef } from 'react';

/**
 * Renders organic, shimmering Arctic Aurora Borealis curtains on a half-resolution
 * canvas with smooth appear/disappear fade cycles whenever `intensity > 0`.
 */
export default function AuroraCanvas({ intensity = 0 }) {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    if (intensity <= 0.01) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let w = 0;
    let h = 0;

    // Half-resolution canvas keeps atmospheric blur silky and CPU usage minimal
    const resize = () => {
      w = Math.max(320, Math.floor(window.innerWidth * 0.5));
      h = Math.max(240, Math.floor(window.innerHeight * 0.5));
      canvas.width = w;
      canvas.height = h;
    };

    resize();
    window.addEventListener('resize', resize);

    // Three staggered Arctic aurora curtains placed cleanly in the visible sky (15%..55%)
    const curtains = [
      {
        baseY: 0.34,
        height: 0.30,
        amp1: 0.06,
        amp2: 0.03,
        freq1: 0.007,
        freq2: 0.016,
        speed: 0.00032,
        fadeSpeed: 0.00042,
        fadePhase: 0.9,
        xStart: -0.02,
        xEnd: 1.02,
        colors: {
          edge: [52, 211, 153],   // Emerald green lower ribbon
          mid: [45, 212, 191],    // Arctic teal
          top: [139, 92, 246],    // Polar violet crown
        },
        maxAlpha: 0.68,
      },
      {
        baseY: 0.44,
        height: 0.28,
        amp1: 0.055,
        amp2: 0.028,
        freq1: 0.008,
        freq2: 0.018,
        speed: -0.00025,
        fadeSpeed: 0.00035,
        fadePhase: 2.9,
        xStart: 0.06,
        xEnd: 0.96,
        colors: {
          edge: [16, 185, 129],   // Deep winter emerald
          mid: [56, 189, 248],    // Frost cyan
          top: [168, 85, 247],    // Soft magenta-violet
        },
        maxAlpha: 0.62,
      },
      {
        baseY: 0.27,
        height: 0.24,
        amp1: 0.045,
        amp2: 0.024,
        freq1: 0.009,
        freq2: 0.021,
        speed: 0.00022,
        fadeSpeed: 0.00048,
        fadePhase: 4.8,
        xStart: 0.12,
        xEnd: 0.9,
        colors: {
          edge: [110, 231, 183],  // Bright mint-green shimmer
          mid: [34, 211, 238],    // Ice cyan
          top: [129, 140, 248],   // Indigo-violet tip
        },
        maxAlpha: 0.54,
      },
    ];

    const render = (time) => {
      const globalIntensity = intensityRef.current;
      ctx.clearRect(0, 0, w, h);

      if (globalIntensity > 0.01) {
        ctx.globalCompositeOperation = 'screen';

        for (let c = 0; c < curtains.length; c += 1) {
          const curtain = curtains[c];

          // Smooth appear/disappear lifecycle across [0 .. 1]
          const rawFade =
            0.5 + 0.5 * Math.sin(time * curtain.fadeSpeed + curtain.fadePhase);
          const fade = Math.pow(rawFade, 1.2);

          if (fade < 0.02) continue;

          const startX = Math.floor(curtain.xStart * w);
          const endX = Math.ceil(curtain.xEnd * w);
          const step = 5;
          const curtainHeight = curtain.height * h;

          for (let x = startX; x <= endX; x += step) {
            const normX = (x - startX) / Math.max(1, endX - startX);
            const edgeTaper = Math.sin(normX * Math.PI);

            // Vertical ray pillars inside the curtain
            const rayShimmer =
              0.52 +
              0.48 *
                Math.sin(x * 0.055 + time * 0.001 + c * 1.9) *
                Math.cos(x * 0.026 - time * 0.0006);

            const alpha =
              curtain.maxAlpha * fade * edgeTaper * rayShimmer * globalIntensity;

            if (alpha < 0.01) continue;

            const waveY =
              curtain.baseY * h +
              Math.sin(x * curtain.freq1 + time * curtain.speed) *
                (curtain.amp1 * h) +
              Math.sin(x * curtain.freq2 - time * curtain.speed * 1.4) *
                (curtain.amp2 * h);

            const rayHeight =
              curtainHeight *
              (0.74 + 0.26 * Math.sin(x * 0.032 + time * 0.0007));
            const topY = waveY - rayHeight;

            const grad = ctx.createLinearGradient(x, waveY, x, topY);
            const { edge, mid, top } = curtain.colors;

            grad.addColorStop(0, `rgba(${edge[0]}, ${edge[1]}, ${edge[2]}, 0)`);
            grad.addColorStop(
              0.14,
              `rgba(${edge[0]}, ${edge[1]}, ${edge[2]}, ${Math.min(1, alpha)})`
            );
            grad.addColorStop(
              0.46,
              `rgba(${mid[0]}, ${mid[1]}, ${mid[2]}, ${Math.min(1, alpha * 0.78)})`
            );
            grad.addColorStop(
              0.8,
              `rgba(${top[0]}, ${top[1]}, ${top[2]}, ${Math.min(1, alpha * 0.38)})`
            );
            grad.addColorStop(1, `rgba(${top[0]}, ${top[1]}, ${top[2]}, 0)`);

            ctx.fillStyle = grad;
            ctx.fillRect(x - 1, topY, step + 2, rayHeight + 6);
          }
        }

        ctx.globalCompositeOperation = 'source-over';
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity > 0.01]);

  if (intensity <= 0.01) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700"
      style={{
        opacity: intensity,
        filter: 'blur(8px)',
      }}
    />
  );
}
