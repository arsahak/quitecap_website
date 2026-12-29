import type { IconName } from "@/components/shared/Icon";

/** The facts about the product that several pages use. Change them here once. */
export const site = {
  name: "Quitecap",
  company: "Quitesolution",
  companyUrl: "https://quitesolution.com",
  /** The public address of this website. Share pictures and search engines need it. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "Quitecap: screen recorder and screenshots for Mac and Windows",
  description:
    "Record your screen, your voice and your webcam on Mac and Windows, and take screenshots you can draw on. Everything stays on your own computer.",
  version: "0.1.0",
};

/** What the app can do, for the menu in the header. Each one leads to the part of the page that shows it. */
export const features = [
  { href: "/#app", label: "Screen recording", text: "Full screen, a window or an area", icon: "screen" },
  { href: "/#screenshots", label: "Screenshots", text: "With arrows, boxes, text and blur", icon: "image" },
  { href: "/#editing", label: "Webcam", text: "Move it, or change its shape", icon: "webcam" },
  { href: "/#app", label: "Voice recording", text: "Only the sound, saved as MP3", icon: "mic" },
  { href: "/#editing", label: "Video editor", text: "Cut both ends and mix the sound", icon: "cut" },
  { href: "/#shortcuts", label: "Shortcuts", text: "Start and stop from any app", icon: "keyboard" },
] as const;

/** The other parts of the page the menu leads to. */
export const links = [
  ["/#privacy", "Privacy"],
  ["/#pricing", "Pricing"],
  ["/#questions", "Questions"],
] as const;

/**
 * What Quitecap costs, in taka. A plan without a `link` says "Coming soon":
 * put the address of the payment page in there once people can pay.
 */
export const plans: { name: string; price: number; period: string; link: string | null; first: string; includes: { icon: IconName; text: string }[] }[] = [
  {
    name: "Free",
    price: 0,
    period: "no payment",
    link: "/#download",
    first: "What you can do",
    includes: [
      { icon: "screen", text: "Record the full screen, a window or an area" },
      { icon: "image", text: "Take screenshots and draw on them" },
      { icon: "mic", text: "Record your voice as an MP3" },
      { icon: "keyboard", text: "Start and stop from any app with shortcuts" },
    ],
  },
  {
    name: "Pro",
    price: 99,
    period: "per month",
    link: null,
    first: "Everything in Free, and also",
    includes: [
      { icon: "webcam", text: "Put your webcam in the video, and move it afterwards" },
      { icon: "cut", text: "Cut both ends of a video" },
      { icon: "speaker", text: "Mix your voice with the sound of the computer" },
      { icon: "video", text: "Record with 60 frames per second" },
    ],
  },
];

/**
 * The installers. Put the link of the file in `file` once it is published;
 * until then the page says "Coming soon" instead of offering a dead link.
 */
export const downloads: { system: string; file: string | null; type: string; needs: string }[] = [
  { system: "Mac", file: null, type: ".dmg", needs: "macOS 13 or newer, Apple silicon" },
  { system: "Windows", file: null, type: ".exe", needs: "Windows 10 or 11, 64-bit" },
];
