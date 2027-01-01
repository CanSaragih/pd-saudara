"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "./Icons";

export interface SteelSelectOption {
  value: string;
  label: string;
  code: string;
  meta?: string;
}

interface SteelSelectProps {
  id: string;
  label: string;
  badgeText: string;
  value: string;
  options: SteelSelectOption[];
  onChange: (value: string) => void;
}

/**
 * Custom sharp architectural dropdown replacing native OS <select>:
 * Full keyboard support (ArrowDown/ArrowUp/Home/End/Enter/Space/Escape),
 * outside-click close, single clean focus ring, and 44px+ touch targets.
 */
export function SteelSelect({
  id,
  label,
  badgeText,
  value,
  options,
  onChange,
}: SteelSelectProps) {
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const labelId = `${id}-label`;

  const selectedOption =
    options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const openMenu = () => {
    const idx = Math.max(
      0,
      options.findIndex((o) => o.value === value)
    );
    setActiveIndex(idx);
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 260 && rect.top > spaceBelow);
    }
    setOpen(true);
  };

  const commitSelection = (opt: SteelSelectOption) => {
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else {
        const chosen = options[activeIndex];
        if (chosen) commitSelection(chosen);
      }
    } else if (e.key === "Tab" && open) {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <label
        id={labelId}
        htmlFor={id}
        className="block text-xs font-medium text-[var(--ink-muted)]"
      >
        {label}
      </label>

      <button
        id={id}
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-activedescendant={
          open && options[activeIndex]
            ? `${listboxId}-opt-${activeIndex}`
            : undefined
        }
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className="mt-1.5 flex min-h-[48px] w-full items-stretch border border-[var(--border-control)] bg-[var(--bg-surface)] text-left transition-colors hover:border-[var(--border-strong)]"
      >
        <span
          aria-hidden="true"
          className="tabular-nums inline-flex w-11 shrink-0 items-center justify-center bg-[#0d1d17] text-[0.7rem] font-bold text-[#f4f7f5]"
        >
          {badgeText}
        </span>

        <span className="flex min-w-0 flex-1 items-center justify-between gap-2 px-3">
          <span className="truncate text-sm font-semibold text-[var(--ink-primary)]">
            {selectedOption?.label}
          </span>
          <ChevronDownIcon
            className={`h-4 w-4 shrink-0 text-[var(--ink-secondary)] transition-transform duration-200 ${
              open ? "rotate-180 text-[var(--accent)]" : ""
            }`}
          />
        </span>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={`absolute left-0 right-0 z-50 border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-floating)] ${
            openUpward ? "bottom-[calc(100%+4px)]" : "top-[calc(100%+4px)]"
          }`}
        >
          <div className="hazard-stripe h-[3px] w-full" aria-hidden="true" />
          <ul className="max-h-[280px] list-none divide-y divide-[var(--border-hairline)] overflow-y-auto p-0">
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === activeIndex;
              return (
                <li
                  key={opt.value}
                  id={`${listboxId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    commitSelection(opt);
                  }}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-3 px-3 py-2 text-sm transition-colors ${
                    isSelected
                      ? "bg-[var(--bg-paper)] font-bold text-[var(--ink-primary)]"
                      : isHighlighted
                        ? "bg-[var(--bg-surface-alt)] text-[var(--ink-primary)]"
                        : "bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`tabular-nums inline-flex h-6 w-9 shrink-0 items-center justify-center text-[0.68rem] font-bold ${
                        isSelected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "bg-[var(--bg-surface-alt)] text-[var(--ink-primary)]"
                      }`}
                    >
                      {opt.code}
                    </span>
                    <span className="truncate">{opt.label}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-2">
                    {opt.meta && (
                      <span className="tabular-nums text-[0.7rem] text-[var(--ink-muted)]">
                        {opt.meta}
                      </span>
                    )}
                    {isSelected && (
                      <CheckIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
