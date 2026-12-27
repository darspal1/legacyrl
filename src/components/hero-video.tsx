'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Fondo de video del hero: yate navegando entre islas cerca de Hvar, Croacia (Pexels,
 * ver public/VIDEO-LICENSE.md). Autoplay silenciado en bucle; si el navegador lo
 * bloquea, aparece un botón discreto. Respeta reduced-motion y ahorro de datos.
 */
export default function HeroVideo({ playLabel }: { playLabel: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.playbackRate = 0.9;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) { setBlocked(true); return; }

    const tryPlay = () => {
      video.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
    };
    tryPlay();
    video.addEventListener('canplay', tryPlay);
    const unlock = () => tryPlay();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    const onVisibility = () => { if (document.hidden) video.pause(); else tryPlay(); };
    document.addEventListener('visibilitychange', onVisibility);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) tryPlay(); else video.pause(); }, { threshold: 0.05 });
    io.observe(video);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <video
        ref={ref}
        className="hero-zoom absolute inset-0 h-full w-full object-cover object-[50%_38%] [filter:saturate(.94)_brightness(.96)]"
        src="/yate-hvar.mp4"
        poster="/yate-hvar-poster.jpg"
        autoPlay muted loop playsInline preload="auto"
        aria-hidden="true" tabIndex={-1}
      />
      {blocked && (
        <button
          type="button"
          onClick={() => { ref.current?.play().then(() => setBlocked(false)).catch(() => {}); }}
          className="absolute bottom-24 right-5 z-20 border border-[#FAF7F2]/60 px-5 py-3 text-[10px] uppercase tracking-[0.22em] text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-[#FAF7F2] hover:text-[#1C1A17] md:right-10"
        >
          {playLabel}
        </button>
      )}
    </>
  );
}
