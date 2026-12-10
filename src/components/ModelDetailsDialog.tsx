"use client";

import { Check, Phone, X } from "lucide-react";
import Image from "next/image";
import { getLenis } from "@/lib/smoothScroll";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type TransitionEvent as ReactTransitionEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/data/products";
import { contact, exampleTripPrice, formatPrice } from "@/data/products";
import { priceSaving, rentalPeriods } from "@/data/pricing";

type ModelDetailsDialogProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function getFocusable(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
  );
  return Array.from(nodes).filter(
    (el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true",
  );
}

export function ModelDetailsDialog({
  product: productProp,
  open,
  onOpenChange,
}: ModelDetailsDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  // Stay mounted after `open` turns false, so the exit can play. `shown`
  // drives the transition; the last product is kept so the content doesn't
  // vanish while the panel fades out.
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const [shownProduct, setShownProduct] = useState(productProp);

  if (productProp && productProp !== shownProduct) setShownProduct(productProp);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (!mounted) return;
    if (!open) {
      setShown(false);
      return;
    }
    // Two frames: the closed state is painted first, so the enter transitions
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(frame);
  }, [open, mounted]);

  // Unmount once the exit has finished (a timer backs up transitionend)
  useEffect(() => {
    if (open || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 320);
    return () => window.clearTimeout(timer);
  }, [open, mounted]);

  const onPanelTransitionEnd = (event: ReactTransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.propertyName === "opacity" && !open) {
      setMounted(false);
    }
  };

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();

    const frame = window.requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      dialog.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      getLenis()?.start();
      previouslyFocused.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = getFocusable(dialogRef.current);
      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  if (!mounted || !shownProduct || typeof document === "undefined") return null;
  const product = shownProduct;

  const includedItems = product.specs?.includes
    ? product.specs.includes
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => item.charAt(0).toUpperCase() + item.slice(1))
    : [];

  const specs: [string, string][] = [
    ["Űrtartalom", `${product.capacity} L`],
    ["Külső méret", product.dimensions],
    ["Max. terhelés", `${product.maxLoad} kg`],
    ["Nyitás", product.opening],
    ...(product.specs?.weight ? ([["Saját súly", product.specs.weight]] as [string, string][]) : []),
    ...(product.specs?.mounting ? ([["Rögzítés", product.specs.mounting]] as [string, string][]) : []),
  ];

  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close();
    }
  };

  return createPortal(
    <div
      className="model-dialog-root"
      data-state={shown ? "open" : "closed"}
      onClick={onBackdropClick}
      role="presentation"
    >
      <div className="model-dialog-backdrop" aria-hidden />

      <div
        ref={dialogRef}
        role="dialog"
        data-lenis-prevent
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="model-dialog-panel"
        onTransitionEnd={onPanelTransitionEnd}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onDialogKeyDown}
      >
        <button
          type="button"
          className="model-dialog-close"
          onClick={close}
          aria-label="Bezárás"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="model-dialog-grid">
          <div className="model-dialog-media">
            {product.popular ? <span className="fj-model-badge">Legnépszerűbb</span> : null}
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="model-dialog-img"
              sizes="(min-width: 900px) 380px, 90vw"
            />
          </div>

          <div className="model-dialog-content">
            <p className="model-dialog-kicker">
              {product.brand}
              {product.specs?.recommended ? ` · ${product.specs.recommended}` : null}
            </p>
            <h2 id={titleId} className="model-dialog-title">
              {product.name}
            </h2>
            <p id={descriptionId} className="model-dialog-tagline">
              {product.tagline}
            </p>

            <dl className="model-dialog-rates">
              {rentalPeriods.map((period) => {
                const saving = priceSaving(product, period.key);
                return (
                  <div key={period.key} className="model-dialog-rate">
                    <dt>{period.label} díj</dt>
                    <dd>
                      <span className="model-dialog-rate-amount">
                        {formatPrice(product.pricing[period.key])}
                      </span>
                      {saving ? (
                        <span className="model-dialog-rate-sale">
                          <span className="sr-only">, a napi díjhoz képest </span>−{saving.percent}%
                        </span>
                      ) : null}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="model-dialog-note">
              Például 5 nap: <strong>{exampleTripPrice(product.pricing.daily, 5)}</strong> ·
              rögzítőkészlettel együtt
            </p>

            <h3 className="model-dialog-label">Műszaki adatok</h3>
            <dl className="model-dialog-specs">
              {specs.map(([label, value]) => (
                <div key={label} className="model-dialog-spec">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {includedItems.length > 0 ? (
              <>
                <h3 className="model-dialog-label">A csomag tartalma</h3>
                <ul className="model-dialog-includes">
                  {includedItems.map((item) => (
                    <li key={item}>
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="model-dialog-actions">
              <a href={contact.phoneHref} className="fj-model-btn fj-model-btn-solid">
                <Phone className="h-4 w-4" aria-hidden />
                Foglalás: {contact.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
