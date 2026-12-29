"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Choice } from "@/components/shared/Choice";
import { Icon } from "@/components/shared/Icon";
import { Switch } from "@/components/shared/Switch";

const LENGTH = 24; // seconds
const RATIO = 560 / 330; // the shape of the lesson
const WIDTH = 0.23; // of the webcam, as a part of the picture
const shapes = [
  ["circle", "Circle"],
  ["rect", "Rectangle"],
] as const;
type Shape = (typeof shapes)[number][0];

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
const time = (s: number) => `00:${s.toFixed(1).padStart(4, "0")}`;
const part = (s: number) => `${(s / LENGTH) * 100}%`;

/** The editor of the app, to try out: play, cut both ends, move the webcam and mix the sound. */
export function EditorDemo({ screen, webcam }: { screen: ReactNode; webcam: ReactNode }) {
  const picture = useRef<HTMLDivElement>(null);
  const grip = useRef<{ x: number; y: number } | null>(null); // where on the webcam the pointer holds it
  const [start, setStart] = useState(4);
  const [end, setEnd] = useState(20);
  const [at, setAt] = useState(4);
  const [playing, setPlaying] = useState(false);
  const [cam, setCam] = useState({ x: 0.74, y: 0.56 });
  const [shape, setShape] = useState<Shape>("circle");
  const [shown, setShown] = useState(true);
  const [volume, setVolume] = useState({ mic: 120, system: 40 });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => setAt((t) => Math.min(t + 0.1, end)), 100);
    return () => clearInterval(tick);
  }, [playing, end]);

  const running = playing && at < end;
  const toggle = () => {
    if (!running && at >= end - 0.05) setAt(start);
    setPlaying(!running);
  };
  const cut = (side: "start" | "end", value: number) => {
    const next = side === "start" ? clamp(value, 0, end - 2) : clamp(value, start + 2, LENGTH);
    if (side === "start") setStart(next);
    else setEnd(next);
    setAt(next);
    setPlaying(false);
    setSaved(false);
  };

  const height = WIDTH * RATIO * (shape === "circle" ? 1 : 0.75);
  const place = (x: number, y: number) => setCam({ x: clamp(x, 0, 1 - WIDTH), y: clamp(y, 0, 1 - height) });
  const pointer = (e: PointerEvent) => {
    const box = picture.current!.getBoundingClientRect();
    return { x: (e.clientX - box.x) / box.width, y: (e.clientY - box.y) / box.height };
  };
  const nudge = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[e.key];
    if (!step) return;
    e.preventDefault();
    place(cam.x + step[0], cam.y + step[1]);
  };

  return (
    <div className="overflow-hidden rounded-[22px] bg-raised text-[15px] shadow-window">
      <div ref={picture} className="relative overflow-hidden" style={{ aspectRatio: RATIO, "--play": running ? "running" : "paused" } as CSSProperties}>
        {screen}
        <button
          type="button"
          aria-label="Webcam picture. Drag it, or move it with the arrow keys."
          hidden={!shown}
          onKeyDown={nudge}
          onPointerDown={(e) => {
            const p = pointer(e);
            grip.current = { x: p.x - cam.x, y: p.y - Math.min(cam.y, 1 - height) };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!grip.current) return;
            const p = pointer(e);
            place(p.x - grip.current.x, p.y - grip.current.y);
          }}
          onPointerUp={() => (grip.current = null)}
          onPointerCancel={() => (grip.current = null)}
          className={`absolute cursor-grab touch-none overflow-hidden border-3 border-white shadow-[0_10px_26px_-10px_rgb(18_32_82/0.6)] transition-[border-radius] duration-300 active:cursor-grabbing ${shape === "circle" ? "rounded-[50%]" : "rounded-xl"}`}
          style={{ left: `${cam.x * 100}%`, top: `${Math.min(cam.y, 1 - height) * 100}%`, width: `${WIDTH * 100}%`, height: `${height * 100}%` }}
        >
          {webcam}
        </button>
      </div>

      <div className="grid gap-4 border-t border-line p-4 sm:p-5">
        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={toggle}
            aria-label={running ? "Pause" : "Play"}
            className="grid size-12 flex-none cursor-pointer place-items-center rounded-full bg-blue text-on-blue transition-colors hover:bg-blue-hover"
          >
            <Icon name={running ? "pause" : "play"} solid={!running} />
          </button>
          <div className="relative mx-2 h-[52px] flex-1">
            <div className="absolute inset-0 flex gap-px overflow-hidden rounded-md">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} className="flex-1 bg-linear-to-b from-tint from-60% to-[color:light-dark(#b9cdf8,#33427a)] to-60%" />
              ))}
            </div>
            <i className="absolute inset-y-0 left-0 bg-raised/75" style={{ width: part(start) }} />
            <i className="absolute inset-y-0 right-0 bg-raised/75" style={{ left: part(end) }} />
            <i className="absolute inset-y-0 border-y-2 border-blue" style={{ left: part(start), right: `calc(100% - ${part(end)})` }} />
            <i className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-red" style={{ left: part(at) }} />
            <input type="range" aria-label="Start of the video" min={0} max={LENGTH} step={0.1} value={start} onChange={(e) => cut("start", Number(e.target.value))} className="trim" />
            <input type="range" aria-label="End of the video" min={0} max={LENGTH} step={0.1} value={end} onChange={(e) => cut("end", Number(e.target.value))} className="trim" />
          </div>
        </div>

        <div className="grid items-center gap-x-7 gap-y-3 sm:grid-cols-2">
          {(["mic", "system"] as const).map((source) => (
            <label key={source} className="flex items-center gap-3">
              <Icon name={source === "mic" ? "mic" : "speaker"} />
              <input
                type="range"
                aria-label={source === "mic" ? "Microphone volume" : "System sound volume"}
                min={0}
                max={200}
                step={5}
                value={volume[source]}
                onChange={(e) => setVolume({ ...volume, [source]: Number(e.target.value) })}
                className="slider min-w-0 flex-1 rounded-full"
                style={{ "--fill": `${volume[source] / 2}%` } as CSSProperties}
              />
              <span className="w-11 text-right text-[14px] text-muted tabular-nums">{volume[source]}%</span>
            </label>
          ))}
          <div className="flex items-center gap-3">
            <Icon name="webcam" />
            <Choice label="Shape of the webcam" options={shapes} value={shape} onChange={setShape} className={`text-[14px] ${shown ? "" : "opacity-45"}`} />
            <span className="ml-auto flex">
              <Switch label="Show the webcam" checked={shown} onChange={setShown} />
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-medium tabular-nums">
              {time(at)} <span className="font-normal text-muted">/ {time(end - start)}</span>
            </span>
            <button type="button" onClick={() => setSaved(true)} className="button h-10 cursor-pointer rounded-xl px-4 text-[15px]">
              Save copy
            </button>
          </div>
        </div>
        <p role="status" className="min-h-[2lh] text-[14px] leading-snug text-muted sm:min-h-[1lh]">
          {saved
            ? `The app would now save a copy of ${(end - start).toFixed(1)} seconds. The original stays as it was.`
            : "Drag the blue handles, or drag the webcam to another corner."}
        </p>
      </div>
    </div>
  );
}
