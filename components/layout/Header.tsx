"use client";

import { Link } from "@/components/shared/Link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { features, links, site } from "@/lib/site";
import { FeaturesMenu } from "./FeaturesMenu";
import { ThemeButton } from "./ThemeButton";
import styles from "./Header.module.css";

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
            <span>{site.name}</span>
          </Link>
          <nav aria-label="Main" className={styles.links}>
            <FeaturesMenu />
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
            <p className="px-[13px] pt-2 pb-1 text-[14px] text-muted">Features</p>
            {features.map(({ href, label, icon }) => (
              <Link key={label} href={href} onClick={(e) => e.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover()} className="flex items-center gap-3">
                <span className="text-blue">
                  <Icon name={icon} />
                </span>
                {label}
              </Link>
            ))}
            <hr className="mx-[13px] my-1.5 border-line" />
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
