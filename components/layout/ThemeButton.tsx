"use client";

import { Icon } from "@/components/shared/Icon";

/** Both icons are on the page; the stylesheet shows the one that fits, so the server never has to guess. */
export function ThemeButton() {
  const toggle = () => {
    const root = document.documentElement;
    const change = () => {
      const dark = root.dataset.theme !== "dark";
      if (dark) root.dataset.theme = "dark";
      else delete root.dataset.theme;
      try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch {} // private windows may refuse to remember it
    };
    // The whole page fades from day to night instead of each part changing on its own.
    if (document.startViewTransition) document.startViewTransition(change);
    else change();
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark"
      className="grid size-10 cursor-pointer place-items-center rounded-xl transition-colors hover:bg-ink/8"
    >
      <span className="dark:hidden">
        <Icon name="moon" />
      </span>
      <span className="hidden dark:block">
        <Icon name="sun" />
      </span>
    </button>
  );
}
