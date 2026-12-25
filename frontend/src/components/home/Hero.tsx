'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { firm } from '@/data/firm';

const VIDEOS = ['/images/hero/video1.mp4', '/images/hero/video2.mp4', '/images/hero/video3.mp4'];
const MOBILE_VIDEO_POSITION = 'object-[30%_center]';

export function Hero() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const touchStartX = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advancedRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const goToNext = useCallback(() => {
    setActive((current) => (current + 1) % VIDEOS.length);
  }, []);

  const goToPrevious = useCallback(() => {
    setActive((current) => (current + VIDEOS.length - 1) % VIDEOS.length);
  }, []);

  const advanceOnce = useCallback(() => {
    if (advancedRef.current) return;
    advancedRef.current = true;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    goToNext();
  }, [goToNext]);

  useEffect(() => {
    advancedRef.current = false;
    const activeVideo = videoRefs.current[active];
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active) {
        video.currentTime = 0;
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });

    if (!activeVideo || document.hidden) return;
    void activeVideo.play().catch(() => {});

    return () => {
      videoRefs.current.forEach((video) => video?.pause());
    };
  }, [active]);

  useEffect(() => {
    let remaining = 10000;
    let startedAt = 0;

    const startTimer = () => {
      if (document.hidden || timerRef.current) return;
      startedAt = Date.now();
      timerRef.current = setTimeout(advanceOnce, remaining);
    };
    const pauseTimer = () => {
      if (!timerRef.current) return;
      clearTimeout(timerRef.current);
      timerRef.current = null;
      remaining = Math.max(0, remaining - (Date.now() - startedAt));
    };
    const onVisibilityChange = () => {
      if (document.hidden) pauseTimer();
      else startTimer();
    };

    startTimer();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      pauseTimer();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [active, advanceOnce]);

  useEffect(() => {
    const onVisibilityChange = () => {
      const activeVideo = videoRefs.current[active];
      if (!activeVideo) return;
      if (document.hidden) activeVideo.pause();
      else void activeVideo.play().catch(() => {});
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [active]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return;
      if (event.key === 'ArrowLeft') goToPrevious();
      if (event.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToNext, goToPrevious]);

  return (
    <section>
      <div
        className="relative min-h-[85svh] w-full overflow-hidden bg-[#081323] md:aspect-[2/1] md:min-h-0 lg:aspect-[8/3]"
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(distance) >= 50) (distance < 0 ? goToNext : goToPrevious)();
          touchStartX.current = null;
        }}
      >
        {VIDEOS.map((src, index) => (
          <video
            key={src}
            ref={(element) => { videoRefs.current[index] = element; }}
            src={src}
            muted
            playsInline
            preload={index === active || index === (active + 1) % VIDEOS.length ? 'auto' : 'metadata'}
            aria-hidden="true"
            onEnded={() => { if (index === active) advanceOnce(); }}
            onError={() => { if (index === active) advanceOnce(); }}
            className={`absolute inset-0 h-full w-full object-cover ${MOBILE_VIDEO_POSITION} md:object-center transition-opacity ${reducedMotion ? 'duration-0' : 'duration-500'} ${index === active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}
          />
        ))}
        <button
          type="button"
          aria-label="Previous video"
          onClick={goToPrevious}
          className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#B89548] bg-[#081323]/50 text-white hover:bg-[#081323]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:left-4 md:h-11 md:w-11"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Next video"
          onClick={goToNext}
          className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#B89548] bg-[#081323]/50 text-white hover:bg-[#081323]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-4 md:h-11 md:w-11"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <h1 className="sr-only">Where Law Meets Strategy. Focused Dispute Resolution.</h1>
      <p className="sr-only">{firm.description}</p>
    </section>
  );
}
