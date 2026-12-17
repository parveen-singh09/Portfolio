'use client';
import { useEffect, useRef } from 'react';
import { getFrameRect } from '../lib/frameLayout';

const FRAME_COUNT = 120;
const framePath = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;

// Fixed full-viewport black canvas with shrunk, centered portrait.
// Whole-page scroll drives continuous forward-and-reverse ping-pong frames.
export function FrameBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const images = [];
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let raf = 0;
    let painted = false;
    let scrollTarget = 0;
    let scrollSmooth = 0;
    let lastFrame = -1;
    let layout = getFrameRect(window.innerWidth, window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let fades = null;

    const buildFades = () => {
      const x0 = layout.dx * dpr;
      const y0 = layout.dy * dpr;
      const w = layout.w * dpr;
      const h = layout.h * dpr;

      const left = ctx.createLinearGradient(x0, 0, x0 + w * 0.3, 0);
      left.addColorStop(0, 'rgba(0,0,0,1)');
      left.addColorStop(0.22, 'rgba(0,0,0,1)');
      left.addColorStop(0.52, 'rgba(0,0,0,0.82)');
      left.addColorStop(1, 'rgba(0,0,0,0)');

      // Reaches solid black at 84% width so the right watermark fades out completely.
      const right = ctx.createLinearGradient(x0 + w * 0.7, 0, x0 + w, 0);
      right.addColorStop(0, 'rgba(0,0,0,0)');
      right.addColorStop(0.32, 'rgba(0,0,0,0.82)');
      right.addColorStop(0.52, 'rgba(0,0,0,1)');
      right.addColorStop(1, 'rgba(0,0,0,1)');

      const top = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.18);
      top.addColorStop(0, 'rgba(0,0,0,1)');
      top.addColorStop(0.2, 'rgba(0,0,0,1)');
      top.addColorStop(0.55, 'rgba(0,0,0,0.72)');
      top.addColorStop(1, 'rgba(0,0,0,0)');

      const bottom = ctx.createLinearGradient(0, y0 + h * 0.72, 0, y0 + h);
      bottom.addColorStop(0, 'rgba(0,0,0,0)');
      bottom.addColorStop(0.45, 'rgba(0,0,0,0.82)');
      bottom.addColorStop(0.78, 'rgba(0,0,0,1)');
      bottom.addColorStop(1, 'rgba(0,0,0,1)');

      fades = { x0, y0, w, h, left, right, top, bottom };
    };

    const sizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      layout = getFrameRect(window.innerWidth, window.innerHeight);
      buildFades();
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
      const wanted = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(index))
      );
      let img = images[wanted];
      if (!img || !img.complete || !img.naturalWidth) {
        img = nearestLoaded(wanted);
        if (!img) return;
      }

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const { x0, y0, w, h, left, right, top, bottom } = fades;
      ctx.drawImage(img, x0, y0, w, h);

      // Paint edge fades inside the canvas (with 2px bleed) to eliminate any 1px border seams.
      const pad = Math.ceil(2 * dpr);
      ctx.fillStyle = left;
      ctx.fillRect(x0 - pad, y0 - pad, w * 0.3 + pad, h + pad * 2);

      ctx.fillStyle = right;
      ctx.fillRect(x0 + w * 0.7, y0 - pad, w * 0.3 + pad, h + pad * 2);

      ctx.fillStyle = top;
      ctx.fillRect(x0 - pad, y0 - pad, w + pad * 2, h * 0.18 + pad);

      ctx.fillStyle = bottom;
      ctx.fillRect(x0 - pad, y0 + h * 0.72, w + pad * 2, h * 0.28 + pad);
    };

    const frameForProgress = (p) => {
      if (reduceMotion) return p * (FRAME_COUNT - 1);
      // 3 half-cycles across full scroll: 0 -> 119 -> 0 -> 119.
      return (0.5 - 0.5 * Math.cos(p * Math.PI * 3)) * (FRAME_COUNT - 1);
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.onload = () => {
        const wanted = frameForProgress(scrollSmooth);
        if (!painted || Math.abs(i - wanted) < 2) {
          painted = true;
          draw(wanted);
          lastFrame = Math.round(wanted);
        }
      };
      img.src = framePath(i);
      images[i] = img;
    }

    const getScrollProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.min(Math.max(window.scrollY / scrollable, 0), 1);
    };

    const onScroll = () => {
      scrollTarget = getScrollProgress();
    };

    const tick = () => {
      const step = reduceMotion ? 1 : 0.14;
      scrollSmooth += (scrollTarget - scrollSmooth) * step;
      if (Math.abs(scrollTarget - scrollSmooth) < 0.0005) {
        scrollSmooth = scrollTarget;
      }
      const nextFrame = frameForProgress(scrollSmooth);
      const rounded = Math.round(nextFrame);
      if (rounded !== lastFrame) {
        draw(nextFrame);
        lastFrame = rounded;
      }
      raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      sizeCanvas();
      const wanted = frameForProgress(scrollSmooth);
      draw(wanted);
      lastFrame = Math.round(wanted);
    };

    sizeCanvas();
    scrollTarget = getScrollProgress();
    scrollSmooth = scrollTarget;
    draw(frameForProgress(scrollSmooth));
    lastFrame = Math.round(frameForProgress(scrollSmooth));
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
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-screen w-screen bg-black pointer-events-none"
    />
  );
}
