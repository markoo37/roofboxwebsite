"use client";

import { useEffect, useRef, useState } from "react";

const clips: { id: string; mp4: string; webm?: string; poster: string }[] = [
  { id: "bridge", mp4: "/video/hero-drone-3s-stabilized-720p.mp4", poster: "/video/hero-drone-poster.jpg" },
  { id: "fjord", webm: "/video/hero-2.webm", mp4: "/video/hero-2.mp4", poster: "/video/hero-2-poster.jpg" },
];

/**
 * Hero clips playing in turn, forever: 1, 2, 1, 2 ... Both are stacked;
 * when one ends the next starts from 0 and cross-fades in, which hides the
 * cut between the two shots. The first poster shows before playback.
 * Reduced motion keeps the first still.
 */
export function HeroVideo({ className }: { className?: string }) {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    refs.current[0]?.play().catch(() => {
      /* Autoplay refused: the poster stays */
    });
  }, []);

  const handleEnded = (index: number) => {
    const next = (index + 1) % clips.length;
    const video = refs.current[next];
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
    setActive(next);
  };

  return (
    <>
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
          // First clip loads at once; the second only after, without blocking it
          preload={i === 0 ? "auto" : reduced ? "none" : "metadata"}
          onPlay={i === 0 ? () => refs.current[1]?.setAttribute("preload", "auto") : undefined}
          onEnded={() => handleEnded(i)}
          aria-hidden
          tabIndex={-1}
        >
          {clip.webm ? <source src={clip.webm} type="video/webm" /> : null}
          <source src={clip.mp4} type="video/mp4" />
        </video>
      ))}
    </>
  );
}
