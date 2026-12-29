/** The facts about the product that several pages use. Change them here once. */
export const site = {
  name: "Quitecap",
  company: "Quitesolution",
  /** The public address of this website. Share pictures and search engines need it. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Quitecap: screen recorder and screenshots for Mac and Windows",
  description:
    "Record your screen, your voice and your webcam on Mac and Windows, and take screenshots you can draw on. Everything stays on your own computer.",
  version: "0.1.0",
};

/**
 * The installers. Put the link of the file in `file` once it is published;
 * until then the page says "Coming soon" instead of offering a dead link.
 */
export const downloads: { system: string; file: string | null; type: string; needs: string }[] = [
  { system: "Mac", file: null, type: ".dmg", needs: "macOS 13 or newer, Apple silicon" },
  { system: "Windows", file: null, type: ".exe", needs: "Windows 10 or 11, 64-bit" },
];
