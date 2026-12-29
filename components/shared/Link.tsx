"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * A link of Next that also works the second time. Next does not scroll when the address stays the same,
 * so whoever pressed "Download", scrolled away and pressed it again would stay where they are.
 */
export function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, "href" | "onNavigate"> & { href: string }) {
  return (
    <NextLink
      href={href}
      onNavigate={(e) => {
        const { hash, href: address } = new URL(href, location.href);
        if (address !== location.href) return;
        const part = hash ? document.getElementById(hash.slice(1)) : document.documentElement;
        if (!part) return;
        e.preventDefault();
        part.scrollIntoView();
      }}
      {...rest}
    />
  );
}
