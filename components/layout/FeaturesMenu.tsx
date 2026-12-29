"use client";

import { Link } from "@/components/shared/Link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { features } from "@/lib/site";

/** Everything the app can do, behind one word in the header. Opens under the mouse, with a tap, or from the keyboard. */
export function FeaturesMenu() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      root.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="features"
        // The mouse has opened it already by being here, so its click must not close it again.
        onClick={(e) => setOpen((e.nativeEvent as PointerEvent).pointerType === "mouse" || !open)}
        className="flex cursor-pointer items-center gap-1 rounded-[11px] py-2 pr-2 pl-[13px] transition-colors hover:bg-ink/8 aria-expanded:bg-ink/8"
      >
        Features
        <span className={`transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron" size={18} />
        </span>
      </button>
      {/* The room above the panel belongs to it, so the mouse can cross it without closing the menu. */}
      <div
        id="features"
        className={`absolute top-full left-1/2 w-[640px] -translate-x-1/2 pt-2.5 transition-[opacity,translate,visibility] duration-250 ease-out ${open ? "" : "invisible -translate-y-2 opacity-0"}`}
      >
        <ul className="grid grid-cols-2 gap-1 rounded-[22px] bg-raised p-2.5 text-ink shadow-window">
          {features.map(({ href, label, text, icon }) => (
            <li key={label}>
              <Link href={href} onClick={() => setOpen(false)} className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition-colors hover:bg-panel">
                <span className="grid size-10 flex-none place-items-center rounded-xl bg-tint text-tint-ink">
                  <Icon name={icon} />
                </span>
                <span className="min-w-0 leading-snug">
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-[13.5px] font-normal text-muted">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
