"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { site } from "@/lib/site";
import { ThemeButton } from "./ThemeButton";
import styles from "./Header.module.css";

const links = [
  ["/#editing", "Recording"],
  ["/#screenshots", "Screenshots"],
  ["/#privacy", "Privacy"],
  ["/#shortcuts", "Shortcuts"],
  ["/#questions", "Questions"],
];

export function Header() {
  const top = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([at]) => setScrolled(!at.isIntersecting));
    watch.observe(top.current!);
    return () => watch.disconnect();
  }, []);

  return (
    <>
      <div ref={top} className="absolute top-0 h-8 w-px" />
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <div className={`column ${styles.row}`}>
          <Link href="/" className={styles.brand}>
            <Logo />
            <span>
              {site.name} <small>by {site.company}</small>
            </span>
          </Link>
          <nav aria-label="Main" className={styles.links}>
            {links.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <ThemeButton />
          <Link href="/#download" className={`button ${styles.download}`}>
            Download
          </Link>
          <button type="button" popoverTarget="menu" aria-label="Menu" className={styles.menuButton}>
            <Icon name="menu" />
          </button>
          <nav id="menu" popover="auto" aria-label="Menu" className={styles.menu}>
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={(e) => e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
