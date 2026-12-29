import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { Landscape } from "./Landscape";
import icon from "./pictures/icon.webp";
import macDark from "./pictures/mac-dark.webp";
import macLight from "./pictures/mac-light.webp";
import winDark from "./pictures/win-dark.webp";
import winLight from "./pictures/win-light.webp";

/** A whole screen. Everything on it is measured in cqw, so it keeps its proportions like a photo, however wide it is. */
function Screen({ label, font, children }: { label: string; font: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="@container relative aspect-[16/10] overflow-clip rounded-[20px] select-none" style={{ fontFamily: font }}>
      {children}
    </div>
  );
}

/** The window of the app: pictures of the real one, by day and by night. */
function App({ light, dark, className }: { light: StaticImageData; dark: StaticImageData; className: string }) {
  const sizes = "(min-width: 1310px) 430px, (min-width: 768px) 33vw, 66vw";
  return (
    <div className={`absolute w-[68cqw] overflow-hidden shadow-[0_0_0_0.5px_rgb(0_0_0/0.25),0_2.4cqw_5cqw_-0.6cqw_rgb(6_14_44/0.55)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.14),0_2.4cqw_5cqw_-0.6cqw_rgb(0_0_0/0.7)] ${className}`}>
      <Image src={light} alt="" sizes={sizes} className="block h-auto w-full dark:hidden" />
      <Image src={dark} alt="" sizes={sizes} className="hidden h-auto w-full dark:block" />
    </div>
  );
}

function Sign({ children, className = "", box = "0 0 20 20" }: { children: ReactNode; className?: string; box?: string }) {
  return (
    <svg viewBox={box} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

const wifi = "M2.5 8.2a11 11 0 0 1 15 0M5.2 11.2a7 7 0 0 1 9.6 0M8 14.1a3 3 0 0 1 4 0";
const apple =
  "M14.1 10.6c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 5.9 1 7.8.6 1 1.4 2 2.4 2s1.3-.6 2.5-.6 1.5.6 2.5.6 1.7-.9 2.3-1.9c.7-1.1 1-2.1 1-2.2 0 0-1.7-.7-1.7-3.1zM12.2 4.7c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.3 1.2-.5.5-.9 1.4-.8 2.3.9.1 1.8-.4 2.3-1.1z";

/** The icons in the Dock, drawn in a square of 48 with the ground of each one below it. */
const dock: { name: string; ground: string; drawing: ReactNode }[] = [
  {
    name: "files",
    ground: "linear-gradient(#4db8ff,#1a78f0)",
    drawing: (
      <>
        <path d="M26 0h22v48H28c-1.5-5-2.2-10-2.2-14.5h-6C20 20 22 9 26 0z" fill="#eaf4ff" />
        <path d="M13 15v5M35 15v5M10 32c8 7 20 7 28 0" stroke="#123a7a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M26 0c-4 9-6 20-6.2 33.5h6c0 4.5.7 9.5 2.2 14.5" stroke="#123a7a" strokeWidth="2" fill="none" />
      </>
    ),
  },
  {
    name: "apps",
    ground: "linear-gradient(#e9edf4,#b9c2d0)",
    drawing: ["#ff5f57", "#ffbd2e", "#34c759", "#0a84ff", "#af52de", "#ff9500", "#5ac8fa", "#ff2d55", "#5e6b80"].map((fill, i) => (
      <rect key={fill} x={9.5 + (i % 3) * 10.5} y={9.5 + Math.floor(i / 3) * 10.5} width="8" height="8" rx="2.4" fill={fill} />
    )),
  },
  {
    name: "browser",
    ground: "linear-gradient(#fdfdfd,#dfe4ec)",
    drawing: (
      <>
        <circle cx="24" cy="24" r="18.5" fill="#1f8ff5" />
        <circle cx="24" cy="24" r="15.5" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2.5" strokeDasharray=".8 3.26" />
        <path d="M35 13L26.5 26.5 21.5 21.5z" fill="#ff4b3e" />
        <path d="M13 35l8.5-13.5 5 5z" fill="#fff" />
      </>
    ),
  },
  { name: "chat", ground: "linear-gradient(#6df07a,#12c53a)", drawing: <path d="M24 10c9.4 0 16 5.7 16 13s-6.6 13-16 13c-1.7 0-3.3-.2-4.8-.6-1.6 1.6-4 2.6-6.7 2.6 1.2-1.3 1.9-2.9 2-4.7C10.5 31 8 27.3 8 23c0-7.3 6.6-13 16-13z" fill="#fff" /> },
  {
    name: "mail",
    ground: "linear-gradient(#3fc1ff,#1467f2)",
    drawing: (
      <>
        <rect x="7.5" y="13" width="33" height="22.5" rx="4" fill="#fff" />
        <path d="M9 15.5l13 10.7a3.2 3.2 0 0 0 4 0l13-10.7" stroke="#2b86f5" strokeWidth="2.2" fill="none" />
      </>
    ),
  },
  {
    name: "photos",
    ground: "#fff",
    drawing: ["#f9b233", "#f3762b", "#e83f4d", "#b65cc0", "#5d78dc", "#3fa9e8", "#4bbf73", "#b4cf3c"].map((fill, i) => (
      <rect key={fill} x="18.5" y="6" width="11" height="17" rx="5.5" fill={fill} opacity=".86" transform={`rotate(${i * 45} 24 24)`} />
    )),
  },
  {
    name: "calendar",
    ground: "#fff",
    drawing: (
      <g textAnchor="middle" fontWeight="600">
        <text x="24" y="14.5" fontSize="9.5" fill="#f0443a">
          DEC
        </text>
        <text x="24" y="39" fontSize="26" fontWeight="400" fill="#1c1c1e">
          29
        </text>
      </g>
    ),
  },
  {
    name: "notes",
    ground: "#fdfdfb",
    drawing: (
      <>
        <path d="M0 0h48v13.5H0z" fill="#ffcf3f" />
        <path d="M9 22h30M9 29.5h30M9 37h19" stroke="#c3c6cc" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  { name: "music", ground: "linear-gradient(#ff6178,#f5264d)", drawing: <path d="M19 33.5V14.5l15-3.5v19" stroke="#fff" strokeWidth="3" fill="none" strokeLinejoin="round" /> },
  {
    name: "settings",
    ground: "linear-gradient(#d3d7de,#8b93a1)",
    drawing: (
      <>
        <circle cx="24" cy="24" r="14.5" fill="none" stroke="#3c4350" strokeWidth="4.5" strokeDasharray="4.2 3.39" />
        <circle cx="24" cy="24" r="11.5" fill="none" stroke="#3c4350" strokeWidth="3.5" />
        <path d="M24 24V13M24 24l9.5 5.5M24 24l-9.5 5.5" stroke="#3c4350" strokeWidth="2.6" />
      </>
    ),
  },
];
// The notes of the music icon.
const notes = [
  [15.5, 34],
  [30.5, 30.5],
];

function Mac() {
  return (
    <Screen label="Quitecap open on a Mac" font="-apple-system, system-ui, sans-serif">
      <Landscape id="mac" small />
      <div className="absolute inset-x-0 top-0 flex h-[3.7cqw] items-center gap-[1.9cqw] bg-white/45 px-[max(1.6cqw,11px)] text-[1.72cqw] font-medium whitespace-nowrap text-[#10131c] backdrop-blur-md dark:bg-black/30 dark:text-white">
        <svg viewBox="0 0 20 20" fill="currentColor" className="size-[2.3cqw]">
          <path d={apple} />
        </svg>
        <b className="font-bold">Quitecap</b>
        {["File", "Edit", "View", "Window", "Help"].map((menu) => (
          <span key={menu}>{menu}</span>
        ))}
        <span className="ml-auto flex items-center gap-[1.5cqw]">
          <Sign className="size-[2cqw]">
            <path d="M3 7V5a2 2 0 0 1 2-2h2M13 3h2a2 2 0 0 1 2 2v2M17 13v2a2 2 0 0 1-2 2h-2M7 17H5a2 2 0 0 1-2-2v-2" />
            <circle cx="10" cy="10" r="2.4" fill="currentColor" />
          </Sign>
          <Sign box="0 0 27 14" className="h-[1.4cqw]">
            <rect x="1" y="1" width="22" height="12" rx="3.5" strokeWidth="1.3" opacity=".6" />
            <rect x="3.2" y="3.2" width="14.5" height="7.6" rx="1.8" fill="currentColor" stroke="none" />
            <path d="M25.5 5.5v3" opacity=".6" />
          </Sign>
          <Sign className="size-[2cqw]">
            <path d={wifi} strokeWidth="2" />
          </Sign>
          <Sign className="size-[1.8cqw]">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.8 12.8L17 17" />
          </Sign>
          <span>Tue 29 Dec 10:42</span>
        </span>
      </div>
      <App light={macLight} dark={macDark} className="top-[6.2cqw] left-[16cqw] rounded-[1.2cqw]" />
      <div className="absolute bottom-[1cqw] left-1/2 flex -translate-x-1/2 items-center gap-[0.9cqw] rounded-[2.3cqw] bg-white/35 p-[0.9cqw] shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.5),0_0_0_0.5px_rgb(0_0_0/0.12)] backdrop-blur-md dark:bg-[#1c2344]/45 dark:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.22)]">
        {dock.map(({ name, ground, drawing }) => (
          <svg key={name} viewBox="0 0 48 48" style={{ background: ground }} className="size-[5.2cqw] rounded-[1.25cqw] shadow-[0_0.3cqw_0.6cqw_rgb(0_0_0/0.18)]">
            {drawing}
            {name === "music" && notes.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4.2" ry="3.5" fill="#fff" />)}
          </svg>
        ))}
        <span className="relative">
          <Image src={icon} alt="" sizes="40px" className="h-auto w-[5.2cqw]" />
          <i className="absolute -bottom-[0.65cqw] left-1/2 size-[0.45cqw] -translate-x-1/2 rounded-full bg-black/75 dark:bg-white/85" />
        </span>
        <i className="mx-[0.2cqw] h-[4.2cqw] w-px bg-black/20 dark:bg-white/25" />
        <svg viewBox="0 0 48 48" className="size-[5.2cqw]">
          <path d="M9 9h30l-3.2 32a4 4 0 0 1-4 3.5H16.2a4 4 0 0 1-4-3.5z" fill="#eef2f8" fillOpacity=".72" stroke="#fff" strokeOpacity=".9" />
          <path d="M17 14l1.7 25M24 14v25M31 14l-1.7 25" stroke="#8d99ad" strokeOpacity=".55" strokeWidth="1.5" />
          <ellipse cx="24" cy="9" rx="15.5" ry="3.2" fill="#fff" stroke="#aab4c4" strokeWidth=".8" />
        </svg>
      </div>
    </Screen>
  );
}

const folder = (
  <>
    <path d="M4 12a4 4 0 0 1 4-4h10l5 5h17a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#e8a317" />
    <path d="M4 19h40v18a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#ffd257" />
    <path d="M15 32h18v9H15z" fill="#2f8fe8" />
  </>
);
const bin = (
  <>
    <path d="M10 12h28l-3.2 29a3 3 0 0 1-3 2.7H16.2a3 3 0 0 1-3-2.7z" fill="#f4f8fd" stroke="#b9c8da" />
    <ellipse cx="24" cy="12" rx="14.5" ry="3.5" fill="#dfe9f4" stroke="#b9c8da" />
    <path d="M19 31l5-8 5 8M18 33.5h12" stroke="#2f86dd" strokeWidth="3" fill="none" strokeLinejoin="round" />
  </>
);
const computer = (
  <>
    <rect x="4" y="8" width="40" height="27" rx="3" fill="#4d5a6b" />
    <rect x="6.5" y="10.5" width="35" height="22" rx="1" fill="#37a6f2" />
    <path d="M19 35h10l1.5 5h-13zM13 40h22v2.5H13z" fill="#aebaca" />
  </>
);
const shelf: [name: string, drawing: ReactNode][] = [
  ["This PC", computer],
  ["Recycle Bin", bin],
  ["Recordings", folder],
];

/** The petals of the picture behind the windows: angle, length and shade of each one. */
const petals = [
  [-118, 1.04, 0], [-88, 1.12, 1], [-58, 1.05, 2], [-30, 1.18, 0], [0, 1.1, 1], [30, 1.18, 2], [58, 1.05, 0], [88, 1.12, 1], [118, 1.04, 2],
  [-74, 0.78, 2], [-44, 0.82, 1], [-15, 0.84, 0], [15, 0.84, 2], [44, 0.82, 1], [74, 0.78, 0],
];

function Windows() {
  return (
    <Screen label="Quitecap open on Windows" font="'Segoe UI Variable', 'Segoe UI', system-ui, sans-serif">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-linear-to-br from-[#5f97dd] to-[#a9cdf3] dark:from-[#0a1330] dark:to-[#030818]">
        <defs>
          {[
            ["#0a3fc4", "#5fb2ff"],
            ["#0b56de", "#8fd0ff"],
            ["#0830a0", "#3f8dfa"],
          ].map(([from, to], i) => (
            <linearGradient key={from} id={`petal-${i}`} x1="0" x2="0.4" y1="1" y2="0">
              <stop stopColor={from} />
              <stop offset="1" stopColor={to} />
            </linearGradient>
          ))}
        </defs>
        {petals.map(([angle, size, shade], i) => (
          <path key={i} d="M0 0C-190-130-250-470-60-690C120-650 250-300 0 0z" fill={`url(#petal-${shade})`} opacity=".9" transform={`translate(800 700) rotate(${angle}) scale(${size})`} />
        ))}
      </svg>
      <div className="absolute top-[2cqw] left-[1.2cqw] grid w-[11cqw] justify-items-center gap-[2cqw] text-center text-[1.45cqw] leading-tight text-white [text-shadow:0_0.1cqw_0.3cqw_rgb(0_0_0/0.55)]">
        {shelf.map(([name, drawing]) => (
          <span key={name} className="grid justify-items-center gap-[0.4cqw]">
            <svg viewBox="0 0 48 48" className="size-[4.8cqw]">
              {drawing}
            </svg>
            {name}
          </span>
        ))}
      </div>
      <App light={winLight} dark={winDark} className="top-[4.6cqw] left-[18cqw] rounded-[0.9cqw]" />
      <div className="absolute inset-x-0 bottom-0 flex h-[5.4cqw] items-center justify-center gap-[0.7cqw] border-t border-black/8 bg-[#eef3fa]/88 text-[#1b1b1b] backdrop-blur-md dark:border-white/8 dark:bg-[#1c2130]/88 dark:text-white">
        <span className="grid size-[4.2cqw] place-items-center">
          <svg viewBox="0 0 48 48" fill="#1683e6" className="size-[3cqw]">
            <path d="M4 4h19v19H4zM25 4h19v19H25zM4 25h19v19H4zM25 25h19v19H25z" />
          </svg>
        </span>
        <span className="mr-[0.4cqw] flex h-[3.3cqw] w-[15cqw] items-center gap-[0.8cqw] rounded-full bg-white/80 px-[1.2cqw] text-[1.5cqw] text-black/60 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.15)] dark:bg-white/10 dark:text-white/70">
          <Sign className="size-[1.7cqw]">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M12.8 12.8L17 17" />
          </Sign>
          Search
        </span>
        {[
          ["folder", folder],
          [
            "browser",
            <g key="browser">
              <circle cx="24" cy="24" r="20" fill="#1478d4" />
              <path d="M4 25C5 11 15 4 25 4c12 0 19 8 19 16 0 7-5 10-10 10-4 0-6-2-6-4 0-3 1-3 1-6 0-4-4-7-9-7C11 13 5 18 4 25z" fill="#3fd0a4" />
              <path d="M16 27c0-6 4-9 7-10-8-3-17 1-19 8-.5 11 7 19 18 19 7 0 12-3 15-7-9 4-21 1-21-10z" fill="#0c4fae" />
            </g>,
          ],
          [
            "shop",
            <g key="shop">
              <path d="M16 14v-3a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v3" stroke="#2b7fd6" strokeWidth="3" fill="none" />
              <path d="M5 14h38v23a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6z" fill="#2b9af0" />
              <path d="M15 20h8v8h-8zM25 20h8v8h-8zM15 30h8v8h-8zM25 30h8v8h-8z" fill="#fff" />
            </g>,
          ],
        ].map(([name, drawing]) => (
          <span key={name as string} className="grid size-[4.2cqw] place-items-center">
            <svg viewBox="0 0 48 48" className="size-[3cqw]">
              {drawing}
            </svg>
          </span>
        ))}
        <span className="relative grid size-[4.2cqw] place-items-center rounded-[0.7cqw] bg-white/75 shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.1)] dark:bg-white/12">
          <Image src={icon} alt="" sizes="32px" className="h-auto w-[3.3cqw]" />
          <i className="absolute bottom-0 h-[0.4cqw] w-[1.9cqw] rounded-full bg-[#1683e6] dark:bg-[#62b5ff]" />
        </span>
        <span className="absolute right-[max(1.4cqw,11px)] flex items-center gap-[1.1cqw]">
          <Sign className="size-[1.5cqw]">
            <path d="M4 12.5l6-6 6 6" />
          </Sign>
          <Sign className="size-[1.9cqw]">
            <path d={wifi} />
          </Sign>
          <Sign className="size-[1.9cqw]">
            <path d="M3 8v4h3l4 3.5v-11L6 8zM13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10" />
          </Sign>
          <span className="text-right text-[1.35cqw] leading-[1.35]">
            10:42 AM
            <br />
            12/29/2026
          </span>
        </span>
      </div>
    </Screen>
  );
}

export const desktops: Record<string, () => ReactNode> = { Mac, Windows };
