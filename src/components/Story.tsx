"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const statement =
  "Képzeld el az utat, ahol a csomagok a tetőn utaznak, és az utastér újra a családé.";

/**
 * Statement + split block under the hero. The statement brightens word by word
 * as it scrolls through; the photo reveals upward once, when it enters.
 */
export function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current!);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".story-word",
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: ".story-statement",
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.4,
            },
          },
        );

        gsap.fromTo(
          ".story-reveal",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".story-reveal", start: "top 85%", once: true },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="story" aria-label="Rólunk">
      <div className="page-container">
        <p className="font-title story-statement">
          {statement.split(" ").map((word, i) => (
            <span key={i} className="story-word">
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="story-split">
          <div className="story-copy">
            <p className="story-count">01</p>
            <h2 className="font-title story-title">
              Felszerelve, kipróbálva, indulásra készen
            </h2>
            <p className="story-text">
              Átvételkor rászereljük a boxot az autódra, beállítjuk a rögzítést,
              és megmutatjuk a zárást. Te csak pakolsz és indulsz.
            </p>
            <a href="#hogyan" className="story-link">
              Hogyan működik
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="story-reveal">
            <div className="story-media">
              <Image
                src="/images/cinematic_hero_pic.png"
                alt="Tetőboxos SUV egy hegyi tó partján"
                fill
                sizes="(min-width: 900px) 50vw, 100vw"
                className="story-media-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
