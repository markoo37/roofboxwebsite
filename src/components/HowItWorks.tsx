"use client";

import { CalendarCheck, Car, RotateCcw, type LucideIcon } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

type Step = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
  /** Extra top margin on md+ for the high–low–high stagger */
  offsetClass: string;
};

const steps: Step[] = [
  {
    icon: CalendarCheck,
    step: "01",
    title: "Egyeztetünk telefonon",
    description:
      "Melyik modell kell, milyen autóra, mikor veszed át. Ha nem vagy biztos a kompatibilitásban, azt is megnézzük.",
    offsetClass: "",
  },
  {
    icon: Car,
    step: "02",
    title: "Átvétel és felszerelés",
    description:
      "Budapesten, előre egyeztetett időpontban. Megmutatjuk a rögzítést, vagy együtt szereljük fel.",
    offsetClass: "md:pt-20 lg:pt-24",
  },
  {
    icon: RotateCcw,
    step: "03",
    title: "Visszaadás, kész",
    description:
      "Ugyanott adod vissza. Ellenőrizzük a boxot, a kauciót pedig azonnal rendezzük.",
    offsetClass: "",
  },
];

type Point = { x: number; y: number };

type Connector = {
  start: Point;
  end: Point;
};

function StepCard({
  icon: Icon,
  step,
  title,
  description,
  cardRef,
}: Omit<Step, "offsetClass"> & { cardRef: (el: HTMLElement | null) => void }) {
  return (
    <article
      ref={cardRef}
      className="relative h-full rounded-2xl border border-black/[0.04] bg-white p-7 shadow-[0_10px_30px_rgba(24,32,40,0.06)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent-soft">
          <Icon className="h-5 w-5 text-brand-accent" strokeWidth={1.75} aria-hidden />
        </div>
        <span
          className="font-display select-none text-4xl font-bold leading-none text-[#ddd9d3] sm:text-[2.75rem]"
          aria-hidden
        >
          {step}
        </span>
      </div>
      <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-brand-dark">
        {title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-brand-muted">{description}</p>
    </article>
  );
}

function curvePath(start: Point, end: Point) {
  const dx = Math.max(end.x - start.x, 1);
  const dy = end.y - start.y;
  // Soft S-curve: leave horizontally, arrive horizontally into the target edge
  const c1 = { x: start.x + dx * 0.45, y: start.y + dy * 0.12 };
  const c2 = { x: end.x - dx * 0.2, y: end.y - dy * 0.12 };
  return `M ${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`;
}

function FlowConnectors({ connectors }: { connectors: Connector[] }) {
  const stroke = "var(--color-brand-accent)";
  if (connectors.length === 0) return null;

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[15] hidden h-full w-full overflow-visible md:block"
      aria-hidden
    >
      <defs>
        <marker
          id="how-flow-arrow"
          markerWidth="9"
          markerHeight="9"
          refX="7"
          refY="4.5"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <path
            d="M1 1 L7.5 4.5 L1 8"
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.75"
          />
        </marker>
      </defs>

      {connectors.map((c, i) => (
        <g key={i}>
          <circle cx={c.start.x} cy={c.start.y} r="2.75" fill={stroke} opacity="0.6" />
          <path
            d={curvePath(c.start, c.end)}
            fill="none"
            stroke={stroke}
            strokeWidth="1.5"
            strokeDasharray="4.5 5.5"
            strokeLinecap="round"
            opacity="0.6"
            markerEnd="url(#how-flow-arrow)"
          />
        </g>
      ))}
    </svg>
  );
}

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([null, null, null]);
  const [connectors, setConnectors] = useState<Connector[]>([]);

  const updateConnectors = useCallback(() => {
    const container = containerRef.current;
    const [cardA, cardB, cardC] = cardRefs.current;
    if (!container || !cardA || !cardB || !cardC) return;

    if (!window.matchMedia("(min-width: 768px)").matches) {
      setConnectors((prev) => (prev.length === 0 ? prev : []));
      return;
    }

    const origin = container.getBoundingClientRect();
    const ra = cardA.getBoundingClientRect();
    const rb = cardB.getBoundingClientRect();
    const rc = cardC.getBoundingClientRect();

    // Anchors sit flush on the card edges; tip leaves room for the arrowhead
    const out = 0;
    const tip = 6;

    setConnectors([
      {
        // 01 right edge (upper-mid) → 02 upper-left edge
        start: {
          x: ra.right - origin.left + out,
          y: ra.top - origin.top + ra.height * 0.28,
        },
        end: {
          x: rb.left - origin.left - tip,
          y: rb.top - origin.top + rb.height * 0.18,
        },
      },
      {
        // 02 right edge (mid) → 03 left edge (mid)
        start: {
          x: rb.right - origin.left + out,
          y: rb.top - origin.top + rb.height * 0.45,
        },
        end: {
          x: rc.left - origin.left - tip,
          y: rc.top - origin.top + rc.height * 0.45,
        },
      },
    ]);
  }, []);

  useLayoutEffect(() => {
    updateConnectors();
  }, [updateConnectors]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => updateConnectors());
    ro.observe(container);
    cardRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });

    window.addEventListener("resize", updateConnectors);

    // Reveal uses transform — remeasure while / after the entrance animation
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName === "transform" || e.propertyName === "opacity") {
        updateConnectors();
      }
    };
    container.addEventListener("transitionend", onTransitionEnd);

    const timers = [80, 200, 400, 700].map((ms) => window.setTimeout(updateConnectors, ms));

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateConnectors);
      container.removeEventListener("transitionend", onTransitionEnd);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [updateConnectors]);

  return (
    <section
      id="hogyan"
      className="relative scroll-mt-20 bg-brand-surface px-4 pb-24 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Hogyan működik"
            title="Három lépés, aztán már úton is lehetsz"
            description={
              <>
                Nincs bonyolult online rendszer: beszélünk, egyeztetünk, és kész.
                <br className="hidden sm:block" /> Pont, ahogy egy helyi bérlőnél elvárható.
              </>
            }
          />
        </Reveal>

        <div ref={containerRef} className="relative mt-14 md:mt-16 md:pb-6 lg:pb-10">
          <FlowConnectors connectors={connectors} />

          <ol className="relative z-10 grid items-start gap-6 md:grid-cols-3 md:gap-x-14 md:gap-y-6 lg:gap-x-20 xl:gap-x-24">
            {steps.map((item, index) => (
              <li key={item.step} className={`h-full ${item.offsetClass}`}>
                <Reveal delay={index * 100} className="h-full">
                  <StepCard
                    icon={item.icon}
                    step={item.step}
                    title={item.title}
                    description={item.description}
                    cardRef={(el) => {
                      cardRefs.current[index] = el;
                    }}
                  />
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
