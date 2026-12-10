"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const clips: { id: string; mp4: string; webm?: string; poster: string }[] = [
  { id: "v1", mp4: "/video/hero-v1.mp4", poster: "/video/hero-v1-poster.jpg" },
  { id: "v2", mp4: "/video/hero-v2.mp4", poster: "/video/hero-v2-poster.jpg" },
  { id: "road", mp4: "/video/hero-3.mp4", poster: "/video/hero-3-poster.jpg" },
];

/**
 * Hero clips playing in turn, forever. All are stacked; when one ends the
 * next starts from 0 and cross-fades in. Only the following clip is
 * preloaded. Playback pauses off-screen and on request (pause button), and
 * a segmented progress bar shows which clip is on. Reduced motion keeps the
 * first still.
 */
export function HeroVideo({ className }: { className?: string }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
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

  const shouldPlay = !reduced && !paused && visible;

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
    setProgress(0);
    setActive(next);
  }, []);

  const handleTime = (index: number) => {
    const v = refs.current[index];
    if (index !== active || !v || !v.duration) return;
    setProgress(v.currentTime / v.duration);
  };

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
          onTimeUpdate={() => handleTime(i)}
          aria-hidden
          tabIndex={-1}
        >
          {clip.webm ? <source src={clip.webm} type="video/webm" /> : null}
          <source src={clip.mp4} type="video/mp4" />
        </video>
      ))}

      <div className="fj-film-grain" aria-hidden />
      <div className="fj-film-vignette" aria-hidden />

      {!reduced && (
        <div className="fj-film-controls">
          <div className="fj-film-progress" aria-hidden>
            {clips.map((clip, i) => (
              <span key={clip.id} className="fj-film-seg">
                <span
                  className="fj-film-seg-fill"
                  style={{ transform: `scaleX(${i < active ? 1 : i === active ? progress : 0})` }}
                />
              </span>
            ))}
          </div>
          <button
            type="button"
            className="fj-film-toggle"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Videó lejátszása" : "Videó szüneteltetése"}
            aria-pressed={paused}
          >
            {paused ? <Play className="h-4 w-4" strokeWidth={2.25} /> : <Pause className="h-4 w-4" strokeWidth={2.25} />}
          </button>
        </div>
      )}
    </div>
  );
}
