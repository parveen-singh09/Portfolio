'use client';
import { useEffect, useRef } from 'react';

const FRAME_COUNT = 120;
const framePath = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;

// Fixed, full-viewport canvas behind all content. Whole-page scroll progress
// maps to a frame index, lerp-smoothed so scrubbing never snaps. Falls back to
// the nearest loaded frame so the canvas is never blank while frames stream in.
// ponytail: canvas + rAF is the lightest way to scrub 120 frames without
// layout thrash or a video element.
export function FrameBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const images = [];
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let current = 0;
    let target = 0;
    let raf = 0;
    let painted = false;

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };

    const nearestLoaded = (from) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        const lo = images[from - d];
        if (lo && lo.complete && lo.naturalWidth) return lo;
        const hi = images[from + d];
        if (hi && hi.complete && hi.naturalWidth) return hi;
      }
      return null;
    };

    const draw = (index) => {
      const wanted = Math.round(index);
      let img = images[wanted];
      if (!img || !img.complete || !img.naturalWidth) {
        img = nearestLoaded(wanted);
        if (!img) return;
      }
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.onload = () => {
        if (!painted || Math.abs(i - current) < 2) {
          painted = true;
          draw(current);
        }
      };
      img.src = framePath(i);
      images[i] = img;
    }

    const progress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.min(Math.max(window.scrollY / scrollable, 0), 1);
    };

    const onScroll = () => {
      target = progress() * (FRAME_COUNT - 1);
    };

    const tick = () => {
      current += (target - current) * (reduceMotion ? 1 : 0.12);
      if (Math.abs(target - current) < 0.01) current = target;
      draw(current);
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      sizeCanvas();
      draw(current);
    };

    sizeCanvas();
    onScroll();
    draw(current);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
        }}
      />
      {/* Readability scrim: darkens left + bottom so overlay text stays legible
          over the portrait. No decorative imagery. */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(100deg, rgba(10,6,4,0.82) 0%, rgba(10,6,4,0.45) 42%, rgba(10,6,4,0.2) 70%, rgba(10,6,4,0.55) 100%)',
        }}
      />
    </>
  );
}
