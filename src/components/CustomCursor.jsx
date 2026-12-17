import React, { useEffect, useRef } from 'react';

/**
 * CustomCursor.jsx
 * ----------------
 * Draws a sleek "neon afterglow tail" (a smooth, fading comet-like trail)
 * as you navigate across the desktop or Knowledge Network.
 *
 * How it works:
 * - Uses an HTML5 <canvas> overlay (pointer-events: none) for 60fps smoothness.
 * - Stores recent pointer positions with timestamps in `trailRef`.
 * - Each frame draws glowing tapered segments that gently fade out over ~240ms.
 * - Automatically stays off on touch-only screens.
 */
export default function CustomCursor({
  theme = 'light',
  trailEnabled = true,
  overdrive = false,
}) {
  const canvasRef = useRef(null);
  const trailRef = useRef([]);
  const pointerRef = useRef({ x: -100, y: -100, active: false });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || !trailEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let frameId;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      const now = performance.now();
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      trailRef.current.push({ x: e.clientX, y: e.clientY, time: now });

      // Keep trail compact (max 20 points)
      if (trailRef.current.length > 20) {
        trailRef.current.shift();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const TRAIL_LIFETIME_MS = overdrive ? 360 : 240;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const now = performance.now();

      // Remove expired trail points so the tail dissolves cleanly when idle
      trailRef.current = trailRef.current.filter(
        (pt) => now - pt.time < TRAIL_LIFETIME_MS
      );

      const points = trailRef.current;

      // Draw tapered neon afterglow tail connecting recent cursor positions
      if (points.length > 1) {
        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const ageRatio = 1 - (now - curr.time) / TRAIL_LIFETIME_MS;
          const progress = i / points.length;
          const alpha = Math.max(0, ageRatio * progress * 0.78);

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(1.5, progress * (overdrive ? 8 : 5.5));

          // Neon cyan-to-violet afterglow (adapted for crisp visibility in Light & Dark modes)
          const strokeColor = overdrive
            ? `rgba(236, 72, 153, ${alpha})`
            : theme === 'dark'
            ? `rgba(0, 245, 255, ${alpha})`
            : `rgba(14, 165, 233, ${alpha})`;

          ctx.strokeStyle = strokeColor;
          ctx.shadowBlur = overdrive ? 18 : 12;
          ctx.shadowColor = overdrive
            ? '#ec4899'
            : theme === 'dark'
            ? '#00f5ff'
            : '#38bdf8';
          ctx.stroke();
        }
      }

      // Soft neon cursor head orb
      if (pointerRef.current.active && points.length > 0) {
        const { x, y } = pointerRef.current;
        ctx.beginPath();
        ctx.arc(x, y, overdrive ? 5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = overdrive
          ? '#f472b6'
          : theme === 'dark'
          ? '#00f5ff'
          : '#0284c7';
        ctx.shadowBlur = 14;
        ctx.shadowColor = overdrive ? '#ec4899' : '#00f5ff';
        ctx.fill();
      }

      frameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [theme, trailEnabled, overdrive]);

  if (!trailEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
