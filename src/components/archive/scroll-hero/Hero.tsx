"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { contact, formatPrice, products } from "@/data/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Natural size of /images/cinematic_hero_pic.png */
const IMG_W = 1672;
const IMG_H = 941;
/* Centre of the roofbox in the photo, as fractions of width / height */
const FOCUS = { x: 0.66, y: 0.49 };

const lowestDaily = Math.min(...products.map((p) => p.pricing.daily));
const minCap = Math.min(...products.map((p) => p.capacity));
const maxCap = Math.max(...products.map((p) => p.capacity));

const panels = [
  {
    title: "Prémium tetőboxok",
    text: `${products.length} gondosan karbantartott tetőbox, ${minCap}–${maxCap} literig. Sílécek, bőröndök, kempingfelszerelés: minden elfér, az utastér szabad marad.`,
  },
  {
    title: "Felszereljük neked",
    text: "Átvételkor a helyszínen felszereljük a boxot, és megmutatjuk a zárást, hogy nyugodtan indulhass útnak.",
  },
  {
    title: "Rugalmas bérlés",
    text: `Napi ${formatPrice(lowestDaily)}-tól, kedvezőbb heti és havi díjakkal. Foglalj telefonon, vedd át Szegeden.`,
    link: { href: "#modellek", label: "Modellek és árak" },
  },
];

const notes = [
  {
    href: "#modellek",
    title: "Modellek és árak",
    text: `${products.length} prémium tetőbox, napi ${formatPrice(lowestDaily)}-tól.`,
  },
  {
    href: contact.phoneHref,
    title: "Foglalás most",
    text: "Rugalmas átvétel Szegeden, segítség a felszereléshez.",
  },
];

type Rect = { t: number; r: number; b: number; l: number };

/**
 * Where the photo sits (cover-sized, never rescaled during scroll) and the
 * crop window it ends in. The photo is only *positioned* so the roofbox lands
 * in the window; the window itself is then animated with clip-path.
 */
function layout(stage: HTMLElement, desktop: boolean) {
  const vw = stage.clientWidth;
  const vh = stage.clientHeight;
  const scale = Math.max(vw / IMG_W, vh / IMG_H);
  const w = IMG_W * scale;
  const h = IMG_H * scale;

  const rootFont = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const gutter = Math.min(Math.max(1.25 * rootFont, vw * 0.04), 3.5 * rootFont);
  const edge = Math.max(gutter, (vw - 90 * rootFont) / 2);
  const navH = (desktop ? 4 : 3.5) * rootFont;

  let box: Rect;
  if (desktop) {
    const content = vw - edge * 2;
    box = { l: edge + content * 0.5 + 16, r: vw - edge, t: navH, b: vh - gutter };
  } else {
    const bandH = Math.round(vh * 0.44);
    box = { l: edge, r: vw - edge, t: navH, b: navH + bandH };
  }

  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
  const cx = (box.l + box.r) / 2;
  const cy = (box.t + box.b) / 2;
  const offX = clamp(cx - FOCUS.x * w, vw - w, 0);
  const offY = clamp(cy - FOCUS.y * h, vh - h, 0);

  // If the photo has no room to move vertically, slide the window to the roofbox instead
  if (!desktop) {
    const bandH = box.b - box.t;
    const roofY = offY + FOCUS.y * h;
    const top = clamp(roofY - bandH / 2, navH, navH + vh * 0.08);
    box = { ...box, t: top, b: top + bandH };
  }

  return {
    photo: { left: offX, top: offY, width: w, height: h },
    clip: `inset(${box.t}px ${vw - box.r}px ${vh - box.b}px ${box.l}px)`,
  };
}

function setNavTone(tone: "overlay" | "plain" | "solid") {
  document.documentElement.dataset.nav = tone;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const stage = root.current!.querySelector<HTMLElement>(".sh-stage")!;
      const photo = root.current!.querySelector<HTMLElement>(".sh-photo")!;
      const mm = gsap.matchMedia(root.current!);

      mm.add(
        {
          desktop: "(min-width: 900px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
          const shift = reduce ? 0 : 28; // reduced motion: cross-fade only, no travel

          const placePhoto = () => gsap.set(photo, layout(stage, desktop).photo);
          placePhoto();
          ScrollTrigger.addEventListener("refreshInit", placePhoto);

          const toneFor = (p: number) => (p >= 0.999 ? "solid" : p < 0.05 ? "overlay" : "plain");

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => setNavTone(toneFor(self.progress)),
              onRefresh: (self) => setNavTone(toneFor(self.progress)),
            },
          });

          // 1 - crop the full-bleed photo down to the roofbox window
          tl.fromTo(
            ".sh-media",
            { clipPath: "inset(0px 0px 0px 0px)" },
            { clipPath: () => layout(stage, desktop).clip, duration: 1, ease: "power2.inOut" },
            0,
          )
            .to(".sh-scrim", { opacity: 0, duration: 0.7 }, 0)
            .to(".sh-intro", { autoAlpha: 0, y: -shift, duration: 0.4, ease: "power1.out" }, 0);

          // 2 - text panels take turns on the free side while the photo holds
          const items = gsap.utils.toArray<HTMLElement>(".sh-panel");
          let at = 0.8;
          items.forEach((el, i) => {
            tl.fromTo(
              el,
              { autoAlpha: 0, y: shift },
              { autoAlpha: 1, y: 0, duration: 0.45, ease: "power2.out" },
              at,
            );
            at += 1.1;
            if (i < items.length - 1) {
              tl.to(el, { autoAlpha: 0, y: -shift, duration: 0.35, ease: "power1.in" }, at - 0.15);
            }
          });
          tl.to({}, { duration: 0.5 }); // hold the last panel before the page moves on

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", placePhoto);
            setNavTone("solid");
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="fooldal" ref={root} className="sh" aria-label="Főoldal">
      <div className="sh-stage">
        <div className="sh-media">
          <div className="sh-photo">
            <Image
              src="/images/cinematic_hero_pic.png"
              alt="Fekete tetőbox egy SUV-n, hegyi tó partján"
              fill
              priority
              sizes="(min-width: 900px) 100vw, 180vh"
              className="sh-photo-img"
            />
          </div>
          <div className="sh-scrim" aria-hidden />
        </div>

        <div className="sh-intro">
          <div className="min-w-0">
            <h1 className="hero-enter hero-enter-delay-1 sh-heading">Több hely</h1>
            <p className="hero-enter hero-enter-delay-2 sh-lead">Tetőbox bérlés Szegeden</p>
          </div>
          <ul className="hero-enter hero-enter-delay-3 sh-notes">
            {notes.map((note) => (
              <li key={note.title}>
                <a href={note.href} className="sh-note">
                  <span className="sh-note-title">{note.title}</span>
                  <span className="sh-note-text">{note.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="sh-panels">
          {panels.map((panel, i) => (
            <article key={panel.title} className="sh-panel">
              <p className="sh-panel-count">
                {String(i + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
              </p>
              <h2 className="font-title sh-panel-title">{panel.title}</h2>
              <p className="sh-panel-text">{panel.text}</p>
              {panel.link && (
                <a href={panel.link.href} className="sh-panel-link">
                  {panel.link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
