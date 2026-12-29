import type { IconName } from "@/components/shared/Icon";

/** The facts about the product that several pages use. Change them here once. */
export const site = {
  name: "Quitecap",
  company: "Quitesolution",
  companyUrl: "https://quitesolution.com",
  /** The public address of this website. Share pictures and search engines need it. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://quitecap.quitesolution.com",
  title: "Quitecap: screen recorder and screenshots for Mac and Windows",
  description:
    "Record your screen, your voice and your webcam on Mac and Windows, and take screenshots you can draw on. Everything stays on your own computer.",
  version: "0.2.0",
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

/** The first version has no plans to choose from. `true` brings the prices back, on the page and in the menu. */
export const showPricing: boolean = false;

/** Where else the menu leads. */
export const links: (readonly [href: string, label: string])[] = [
  ["/#privacy", "Privacy"],
  ...(showPricing ? [["/#pricing", "Pricing"] as const] : []),
  ["/#questions", "Questions"],
  ["/blog", "Blog"],
];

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
 * The installers lie on the server in `/var/www/quitecap/assets`, next to the website, and nginx hands them out.
 * They are not in this repository, so the links lead nowhere on `localhost`. For a new version, put its files
 * there first and then change `site.version`. `false` makes the page say "Coming soon" instead.
 */
const released: boolean = true;
const installer = (name: string) => (released ? `/assets/Quitecap-${site.version}-${name}` : null);

/** `first` is what people meet when they open the app for the first time, because the installers are not signed yet. */
export const downloads: { system: string; file: string | null; type: string; needs: string; other?: { label: string; file: string | null }; first: string }[] = [
  {
    system: "Mac",
    file: installer("mac-arm64.dmg"),
    type: ".dmg",
    needs: "macOS 13 or newer, Apple silicon",
    other: { label: "Download for Intel Macs", file: installer("mac-x64.dmg") },
    first: "The Mac says it cannot check Quitecap. Click Done, then choose Open Anyway in System Settings under Privacy & Security.",
  },
  {
    system: "Windows",
    file: installer("win-x64.exe"),
    type: ".exe",
    needs: "Windows 10 or 11, 64-bit",
    first: "Windows may say that it protected your PC. Click More info, then Run anyway.",
  },
];
