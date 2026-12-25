'use client';

import { useEffect, useRef, useState } from 'react';
import { VortexField } from '@/lib/vortexField';

const FRAME_MS = 1000 / 60;
const STILL_STEPS = 110; // enough for full trails when nothing is moving
const RUNNING_STEPS = 25;

// Keeps the headline clear and fades the bottom edge.
const MASK =
  'radial-gradient(ellipse 78% 50% at 28% 14%, transparent 84%, #000 128%), linear-gradient(to top, transparent, #000 22%)';

export default function StormField({ children }: { children: React.ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const isPlayingRef = useRef(true);
  const controlsRef = useRef<{ play: () => void; pause: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let field: VortexField | undefined;
    let frame = 0;
    let isVisible = true;
    let lastFrameAt = 0;
    let resizeTimer = 0;
    let size = '';

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // Holds the speed steady on 120 Hz and faster screens.
      if (now - lastFrameAt < FRAME_MS - 2) return;
      lastFrameAt = now;
      field?.step();
    };
    const update = () => {
      const shouldRun = isPlayingRef.current && isVisible;
      if (shouldRun && !frame) frame = requestAnimationFrame(tick);
      if (!shouldRun && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const setPlaying = (next: boolean) => {
      isPlayingRef.current = next;
      setIsPlaying(next);
      update();
    };
    const start = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || size === `${width}x${height}`) return;
      size = `${width}x${height}`;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      field = new VortexField(context, width, height);
      const steps = isPlayingRef.current ? RUNNING_STEPS : STILL_STEPS;
      for (let i = 0; i < steps; i++) field.step();
    };
    const onMotionChange = () => setPlaying(!reducedMotion.matches);

    controlsRef.current = { play: () => setPlaying(true), pause: () => setPlaying(false) };
    isPlayingRef.current = !reducedMotion.matches;
    start();
    onMotionChange();

    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(start, 120);
    });
    const visibilityObserver = new IntersectionObserver(entries => {
      isVisible = entries[entries.length - 1].isIntersecting;
      update();
    });
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    reducedMotion.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  const toggle = () => (isPlaying ? controlsRef.current?.pause() : controlsRef.current?.play());

  return (
    <section aria-label="Introduction" className="relative">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Thousands of particles swirling around eight moving vortices, like a wind map."
        className="absolute inset-x-0 -top-20 h-[calc(100%+80px)] w-full"
        style={{ maskImage: MASK, maskComposite: 'intersect' }}
      />
      <div className="wrap relative flex min-h-[clamp(720px,60vw,860px)] flex-col justify-between gap-12 pb-7 pt-[clamp(28px,5vw,72px)]">
        <div>{children}</div>
        <div className="flex items-center gap-[18px] self-start rounded-[13px] bg-[#101215] p-1.5 pl-[18px] text-base">
          <span className="leading-[1.4] text-body">
            Particles carried by eight interacting vortices, simulated live
          </span>
          <button
            type="button"
            onClick={toggle}
            className="min-h-11 flex-none rounded-[9px] bg-control px-4 font-medium"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
    </section>
  );
}
