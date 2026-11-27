import { useEffect, useRef } from 'react';

interface HeroVideoProps {
  poster: string;
  className?: string;
}

const SOURCES = {
  small: '/videos/hero_heritage_480.mp4', // ~1 MB, phones
  large: '/videos/hero_heritage_720.mp4' // ~3 MB, tablets and desktop
};

/**
 * Decorative background video. The poster image renders immediately (and in the prerendered HTML);
 * the video file is only fetched after the page has loaded, never for visitors who asked for
 * reduced motion or data saving, and in a smaller size on phones.
 */
export const HeroVideo = ({ poster, className }: HeroVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion || saveData) return;

    const start = () => {
      video.src = window.innerWidth < 768 ? SOURCES.small : SOURCES.large;
      video.play().catch(() => {
        /* autoplay blocked: the poster stays visible */
      });
    };

    if (document.readyState === 'complete') {
      start();
      return;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-hidden="true"
      className={className}
    />
  );
};
