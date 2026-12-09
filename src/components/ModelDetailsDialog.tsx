"use client";

import { Check, Phone, X } from "lucide-react";
import Image from "next/image";
import { getLenis } from "@/lib/smoothScroll";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/data/products";
import { contact, exampleTripPrice, formatPrice } from "@/data/products";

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
  product,
  open,
  onOpenChange,
}: ModelDetailsDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();

    const frame = window.requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = getFocusable(dialog);
      (focusable[0] ?? dialog).focus();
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

      if (event.shiftKey && active === first) {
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

  if (!open || !product || typeof document === "undefined") return null;

  const includedItems = product.specs?.includes
    ? product.specs.includes.split(",").map((item) => item.trim()).filter(Boolean)
    : [];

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
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-6 sm:p-8"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>

          <div className="model-dialog-content">
            <p className="font-subtext text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">
              {product.brand}
            </p>
            <h2
              id={titleId}
              className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] text-brand-dark sm:text-3xl"
            >
              {product.name}
            </h2>
            <p
              id={descriptionId}
              className="font-subtext mt-3 text-base leading-relaxed text-brand-muted"
            >
              {product.tagline}
            </p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold tracking-[-0.03em] text-brand-dark">
                {formatPrice(product.pricing.daily)}
              </span>
              <span className="text-sm text-brand-muted">/ nap</span>
            </div>

            <div className="model-dialog-rates mt-4">
              <div>
                <p className="text-[11px] text-brand-muted">Napi</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.daily)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-brand-muted">Heti</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.weekly)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-brand-muted">Havi</p>
                <p className="mt-0.5 text-sm font-semibold text-brand-dark">
                  {formatPrice(product.pricing.monthly)}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-brand-muted">
              Példa: 5 nap ={" "}
              <span className="font-semibold text-brand-dark">
                {exampleTripPrice(product.pricing.daily, 5)}
              </span>
            </p>

            <dl className="model-dialog-specs">
              <div>
                <dt>Kapacitás</dt>
                <dd>{product.capacity} liter</dd>
              </div>
              <div>
                <dt>Külső méret</dt>
                <dd>{product.dimensions}</dd>
              </div>
              <div>
                <dt>Max. terhelés</dt>
                <dd>{product.maxLoad} kg</dd>
              </div>
              <div>
                <dt>Nyitás</dt>
                <dd>{product.opening}</dd>
              </div>
              {product.specs?.weight ? (
                <div>
                  <dt>Súly</dt>
                  <dd>{product.specs.weight}</dd>
                </div>
              ) : null}
              {product.specs?.mounting ? (
                <div>
                  <dt>Rögzítés</dt>
                  <dd>{product.specs.mounting}</dd>
                </div>
              ) : null}
              {product.specs?.recommended ? (
                <div>
                  <dt>Ajánlott</dt>
                  <dd>{product.specs.recommended}</dd>
                </div>
              ) : null}
            </dl>

            {includedItems.length > 0 ? (
              <div className="mt-6">
                <p className="text-sm font-semibold text-brand-dark">Tartozékok</p>
                <ul className="mt-3 space-y-2">
                  {includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-dark"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <a
              href={contact.phoneHref}
              className="model-dialog-cta"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {product.name} foglalása
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
