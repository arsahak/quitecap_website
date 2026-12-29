"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Choice } from "@/components/shared/Choice";
import { Corners } from "@/components/shared/Corners";
import { Icon, type IconName } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { Switch } from "@/components/shared/Switch";
import { Wave } from "@/components/shared/Wave";

const pages = [
  ["video", "Video", "video"],
  ["image", "Screenshot", "image"],
  ["audio", "Voice", "mic"],
  ["library", "Library", "library"],
] as const;
const modes = [
  ["screen", "Full screen", "screen"],
  ["window", "Window", "window"],
  ["area", "Area", "area"],
] as const;
type Page = (typeof pages)[number][0];
type Kind = Exclude<Page, "library">;
type Mode = (typeof modes)[number][0];
type Item = { id: number; kind: Kind; name: string; note: string };

const examples: Item[] = [
  { id: -1, kind: "video", name: "Science, lesson 4", note: "12:40" },
  { id: -2, kind: "image", name: "Trip to the lake", note: "PNG" },
  { id: -3, kind: "audio", name: "Notes for Monday", note: "03:15" },
];

/** Where the corners stand on the little desktop: top, right, bottom, left. */
const frames: Record<Mode, string> = { screen: "-4% -2.5%", window: "27% 9% 9% 39%", area: "18% 71% 45% 8%" };

const two = (n: number) => String(n).padStart(2, "0");
const clock = (seconds: number) => `${two(Math.floor(seconds / 60))}:${two(seconds % 60)}`;

/** The desktop that is captured: the lake from the top of the page, with two windows on it. */
function Desk() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-linear-to-b from-[color:light-dark(#b7d0ff,#17255a)] to-[color:light-dark(#fbeeea,#8d5f83)] to-70%">
      <i className="absolute top-[29%] left-[13%] aspect-square w-[10%] rounded-full bg-red" />
      <i className="absolute inset-x-0 top-[52%] bottom-0 bg-linear-to-b from-[color:light-dark(#d3e1ff,#3b4a86)] to-[color:light-dark(#7ea3f4,#131d44)]" />
      {["top-[12%] left-[30%] h-[52%] w-[40%] opacity-75", "top-[31%] left-[41%] h-[56%] w-[48%]"].map((place) => (
        <div key={place} className={`absolute grid content-start gap-[7%] rounded-[5px] bg-raised p-[3%] shadow-[0_8px_24px_-10px_rgb(18_32_82/0.5)] ${place}`}>
          <i className="h-1 w-1/4 rounded-full bg-ink/20" />
          <i className="mt-[4%] h-1.5 w-3/5 rounded-full bg-ink/45" />
          <i className="h-1 rounded-full bg-ink/14" />
          <i className="h-1 rounded-full bg-ink/14" />
          <i className="h-1 w-4/5 rounded-full bg-ink/14" />
        </div>
      ))}
    </div>
  );
}

function Option({ icon, label, note, children }: { icon: IconName; label: string; note: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl bg-panel px-3.5 py-3 lg:gap-3 lg:px-4">
      <Icon name={icon} />
      <div className="min-w-0 flex-1 leading-snug">
        <p className="truncate font-medium">{label}</p>
        <p className="truncate text-[13px] text-muted">{note}</p>
      </div>
      {children}
    </div>
  );
}

/**
 * The window of the app, to try out: choose, record, stop, and find the result in the library.
 * It only plays along: nothing on the visitor's computer is captured.
 */
export function AppDemo({ webcam }: { webcam: ReactNode }) {
  const [page, setPage] = useState<Page>("video");
  const [mode, setMode] = useState<Mode>("screen");
  const [on, setOn] = useState({ mic: true, system: true, webcam: true, copy: true });
  const [seconds, setSeconds] = useState<number | null>(null); // null while nothing is recorded
  const [items, setItems] = useState(examples);

  const recording = seconds !== null;
  useEffect(() => {
    if (!recording) return;
    const tick = setInterval(() => setSeconds((s) => (s === null ? s : s + 1)), 1000);
    return () => clearInterval(tick);
  }, [recording]);

  const flip = (key: keyof typeof on) => (value: boolean) => setOn({ ...on, [key]: value });
  const keep = (kind: Kind, note: string) => {
    const made = items.filter((i) => i.id > 0 && i.kind === kind).length;
    const name = { video: "Your recording", image: "Your screenshot", audio: "Your voice" }[kind];
    setItems([{ id: items.length, kind, name: made ? `${name} ${made + 1}` : name, note }, ...items].slice(0, 6));
    setPage("library");
  };
  const stop = () => {
    if (page !== "library") keep(page, clock(seconds ?? 0));
    setSeconds(null);
  };

  const silent = page === "audio" && !on.mic && !on.system;
  return (
    <div className="grid overflow-hidden rounded-[22px] bg-panel text-[15px] shadow-window grid-cols-1 lg:grid-cols-[208px_minmax(0,1fr)]">
      <div className="flex flex-col p-2 lg:p-3">
        <p className="hidden items-center gap-3 px-3 pt-3 pb-5 text-[16px] font-semibold lg:flex">
          <Logo size={24} /> Quitecap
        </p>
        <div role="group" aria-label="Pages of the app" className="grid grid-cols-4 gap-1 lg:grid-cols-1">
          {pages.map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              disabled={recording}
              aria-pressed={page === id}
              onClick={() => setPage(id)}
              className="flex cursor-pointer flex-col items-center gap-1 rounded-xl px-1 py-2 text-[13px] font-medium text-muted transition-colors max-[350px]:text-[11.5px] enabled:hover:text-ink disabled:cursor-default disabled:opacity-45 aria-pressed:bg-raised aria-pressed:text-ink aria-pressed:opacity-100 aria-pressed:[&_svg]:text-blue lg:flex-row lg:gap-3 lg:px-3 lg:text-[15px]"
            >
              <Icon name={icon} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="m-2 mt-0 flex h-[640px] flex-col gap-3 rounded-2xl bg-raised p-3.5 sm:p-5 md:h-[600px] lg:mt-2 lg:ml-0">
        {recording ? (
          <div className="grid flex-1 place-content-center justify-items-center gap-5 rounded-2xl bg-panel" aria-live="polite">
            <p className="flex items-center gap-2.5 font-medium">
              <i className="size-2.5 animate-pulse rounded-full bg-red" /> Recording
            </p>
            <p className="text-[64px] leading-none font-semibold tracking-tight tabular-nums" aria-hidden="true">
              {clock(seconds)}
            </p>
            <button type="button" onClick={stop} className="h-11 cursor-pointer rounded-xl bg-[#d63b42] px-5 font-semibold text-white transition-colors hover:bg-[#c93239]">
              Stop and save
            </button>
          </div>
        ) : page === "library" ? (
          <>
            <h3 className="flex h-10 items-center text-[20px] font-semibold tracking-tight">Library</h3>
            <ul className="grid min-h-0 flex-1 grid-cols-2 content-start gap-x-4 gap-y-5 overflow-y-auto sm:grid-cols-3">
              {items.map((item) => (
                <li key={item.id} className="min-w-0">
                  <div className="relative mb-2 aspect-[16/10] overflow-hidden rounded-xl bg-panel">
                    {item.kind === "audio" ? <Wave className="absolute inset-x-[12%] inset-y-[24%] h-[52%] w-[76%] text-blue" /> : <Desk />}
                    {item.kind !== "image" && (
                      <span className="absolute right-2 bottom-2 rounded-md bg-[#1b1d24]/85 px-1.5 text-[12px] font-medium text-white tabular-nums">{item.note}</span>
                    )}
                  </div>
                  <p className="truncate font-medium">{item.name}</p>
                  <p className="text-[13px] text-muted">{{ video: "Video, MP4", image: "Screenshot, PNG", audio: "Voice, MP3" }[item.kind]}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h3 className="flex h-10 items-center text-[20px] font-semibold tracking-tight">{pages.find(([id]) => id === page)![1]}</h3>
              {page !== "audio" && <Choice label="Part of the screen" options={modes} value={mode} onChange={setMode} className="w-full max-sm:text-[14px] max-sm:[&_svg]:hidden sm:w-auto" />}
            </div>
            <div className="grid min-h-0 flex-1 place-items-center rounded-2xl bg-panel p-6 sm:p-8">
              {page === "audio" ? (
                <Wave className={`h-32 w-full max-w-md transition-[color,scale] duration-500 ease-out ${silent ? "scale-y-10 text-ink/25" : "text-blue"}`} />
              ) : (
                <div className="relative aspect-[16/9] w-full max-w-[530px] rounded-lg">
                  <Desk />
                  {page === "video" && (
                    <div className={`absolute right-[3%] bottom-[5%] w-[17%] overflow-hidden rounded-full border-2 border-white transition duration-300 ease-out ${on.webcam ? "" : "scale-75 opacity-0"}`}>
                      {webcam}
                    </div>
                  )}
                  <div className="absolute text-blue transition-[inset] duration-600 ease-out" style={{ inset: frames[mode] }}>
                    <Corners />
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2 md:flex-row md:gap-3">
              {page === "image" ? (
                <>
                  <Option icon="copy" label="Copy to clipboard" note={on.copy ? "Ready to paste right away" : "Off"}>
                    <Switch label="Copy to clipboard" checked={on.copy} onChange={flip("copy")} />
                  </Option>
                  <Option icon="image" label="File format" note="PNG, sharpest" />
                </>
              ) : (
                <>
                  <Option icon="mic" label="Microphone" note={on.mic ? "Your voice" : "Off"}>
                    <Switch label="Microphone" checked={on.mic} onChange={flip("mic")} />
                  </Option>
                  <Option icon="speaker" label="System sound" note={on.system ? "Everything you hear" : "Off"}>
                    <Switch label="System sound" checked={on.system} onChange={flip("system")} />
                  </Option>
                  {page === "video" && (
                    <Option icon="webcam" label="Webcam" note={on.webcam ? "In the corner" : "Off"}>
                      <Switch label="Webcam" checked={on.webcam} onChange={flip("webcam")} />
                    </Option>
                  )}
                </>
              )}
            </div>
            <div className="flex items-center justify-between gap-4">
              <p className="flex min-w-0 items-center gap-2.5 text-[14px] leading-snug text-muted max-sm:[&>svg]:hidden">
                <Icon name="folder" />
                <span>
                  {silent ? (
                    "Turn on a sound source to record"
                  ) : (
                    <>
                      Downloads/
                      <wbr />
                      Quitecap
                    </>
                  )}
                </span>
              </p>
              {page === "image" ? (
                <button type="button" onClick={() => keep("image", "PNG")} className="button h-11 cursor-pointer rounded-xl px-5 text-[15px] whitespace-nowrap">
                  Take screenshot
                </button>
              ) : (
                <button
                  type="button"
                  disabled={silent}
                  onClick={() => setSeconds(0)}
                  className="flex h-11 cursor-pointer items-center gap-2.5 rounded-xl bg-[#d63b42] px-5 font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#c93239] disabled:cursor-default disabled:opacity-45"
                >
                  <i className="size-2.5 rounded-full bg-white" /> Start recording
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
