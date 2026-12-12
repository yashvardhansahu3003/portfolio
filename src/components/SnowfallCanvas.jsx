import { useEffect, useRef } from 'react';

/**
 * Full-screen interactive snowfall canvas.
 * Snowflakes drift smoothly downward across the dark background and
 * actively avoid/repel away from the user's cursor as it moves.
 */
export default function SnowfallCanvas({ enabled = true, theme = 'dark' }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const REPEL_RADIUS = 130;
    const MAX_SPEED = 9;

    const createFlake = (randomY = true) => {
      const radius = 1.2 + Math.random() * 2.6;
      const baseVy = 0.55 + (radius / 3.8) * 1.15 + Math.random() * 0.35;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 30,
        vx: (Math.random() - 0.5) * 0.4,
        vy: baseVy,
        baseVy,
        radius,
        opacity: 0.35 + Math.random() * 0.55,
        driftPhase: Math.random() * Math.PI * 2,
        driftFreq: 0.0008 + Math.random() * 0.0014,
        driftAmp: 0.25 + Math.random() * 0.45,
        isWarmTint: Math.random() < 0.08, // subtle warm starlight/frost variety
      };
    };

    let flakes = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(
        140,
        Math.max(65, Math.floor((width * height) / 14500))
      );

      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const handleMouseMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handleTouchMove = (event) => {
      if (event.touches && event.touches.length > 0) {
        pointer.x = event.touches[0].clientX;
        pointer.y = event.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];

        // Natural gentle horizontal sway
        const swayVx =
          Math.sin(time * flake.driftFreq + flake.driftPhase) * flake.driftAmp;

        // Cursor avoidance repulsion physics
        if (pointer.active) {
          const dx = flake.x - pointer.x;
          const dy = flake.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < REPEL_RADIUS) {
            const closeness = 1 - dist / REPEL_RADIUS;
            const push = closeness * closeness * 4.5 + closeness * 1.4;

            let nx = 0;
            let ny = -1;
            if (dist > 0.001) {
              nx = dx / dist;
              ny = dy / dist;
            } else {
              const angle = (i * 1.618) % (Math.PI * 2);
              nx = Math.cos(angle);
              ny = Math.sin(angle);
            }

            flake.vx += nx * push;
            flake.vy += ny * push;
          }
        }

        // Smoothly ease velocities back toward natural downward drift
        flake.vx += (swayVx - flake.vx) * 0.055;
        flake.vy += (flake.baseVy - flake.vy) * 0.055;

        // Clamp speed so fast cursor sweeps feel crisp without teleporting
        const speed = Math.hypot(flake.vx, flake.vy);
        if (speed > MAX_SPEED) {
          const scale = MAX_SPEED / speed;
          flake.vx *= scale;
          flake.vy *= scale;
        }

        flake.x += flake.vx;
        flake.y += flake.vy;

        // Wrap horizontally and respawn cleanly at top
        if (flake.x < -12) flake.x = width + 12;
        if (flake.x > width + 12) flake.x = -12;

        if (flake.y > height + 12) {
          flake.y = -10;
          flake.x = Math.random() * width;
          flake.vx = swayVx;
          flake.vy = flake.baseVy;
        } else if (flake.y < -36) {
          flake.y = -36;
          flake.vy = Math.abs(flake.vy) * 0.3;
        }

        const isLightTheme = themeRef.current === 'light';

        // Draw crisp snowflake with soft frost halo; in Light mode add a subtle sky-blue tint so snow pops against white morning sky
        if (flake.radius > 2.4) {
          const glow = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 2.3
          );
          glow.addColorStop(
            0,
            isLightTheme
              ? `rgba(255, 255, 255, ${Math.min(1, flake.opacity + 0.15)})`
              : flake.isWarmTint
              ? `rgba(254, 243, 199, ${flake.opacity})`
              : `rgba(248, 250, 252, ${flake.opacity})`
          );
          glow.addColorStop(
            0.55,
            isLightTheme
              ? `rgba(56, 189, 248, ${flake.opacity * 0.55})`
              : `rgba(186, 230, 253, ${flake.opacity * 0.35})`
          );
          glow.addColorStop(1, 'rgba(186, 230, 253, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius * 2.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = isLightTheme
            ? `rgba(14, 165, 233, ${Math.min(0.75, flake.opacity * 0.7)})`
            : flake.isWarmTint
            ? `rgba(254, 243, 199, ${flake.opacity})`
            : `rgba(248, 250, 252, ${flake.opacity})`;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fill();

          if (isLightTheme) {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, flake.opacity + 0.1)})`;
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, Math.max(0.7, flake.radius * 0.6), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
