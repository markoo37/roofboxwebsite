"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const clips: { id: string; mp4: string; webm?: string; poster: string }[] = [
  { id: "v1", mp4: "/video/hero-v1.mp4", poster: "/video/hero-v1-poster.jpg" },
  { id: "v2", mp4: "/video/hero-v2.mp4", poster: "/video/hero-v2-poster.jpg" },
  { id: "road", mp4: "/video/hero-3.mp4", poster: "/video/hero-3-poster.jpg" },
];

/**
 * Hero clips playing in turn, forever. All are stacked; when one ends the
 * next starts from 0 and cuts in (no fade). Only the following clip is
 * preloaded. Playback pauses off-screen. Reduced motion keeps the first
 * still.
 */
export function HeroVideo({ className }: { className?: string }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setReduced(true);
  }, []);

  // Pause when scrolled out of view
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = !reduced && visible;

  useEffect(() => {
    const video = refs.current[active];
    if (!video) return;
    if (shouldPlay) {
      video.play().catch(() => {
        /* Autoplay refused: the poster stays */
      });
      refs.current[(active + 1) % clips.length]?.setAttribute("preload", "auto");
    } else {
      video.pause();
    }
  }, [active, shouldPlay]);

  const handleEnded = useCallback((index: number) => {
    const next = (index + 1) % clips.length;
    const video = refs.current[next];
    if (!video) return;
    video.currentTime = 0;
    setActive(next);
  }, []);

  return (
    <div ref={rootRef} className="fj-film">
      {clips.map((clip, i) => (
        <video
          key={clip.mp4}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={className}
          data-clip={clip.id}
          data-active={i === active}
          poster={clip.poster}
          muted
          playsInline
          preload={i === 0 ? "auto" : "none"}
          onEnded={() => handleEnded(i)}
          aria-hidden
          tabIndex={-1}
        >
          {clip.webm ? <source src={clip.webm} type="video/webm" /> : null}
          <source src={clip.mp4} type="video/mp4" />
        </video>
      ))}

      <div className="fj-film-grain" aria-hidden />
      <div className="fj-film-vignette" aria-hidden />
    </div>
  );
}
