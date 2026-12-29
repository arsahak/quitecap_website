"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Icon } from "@/components/shared/Icon";
import styles from "./Recorder.module.css";

const modes = [
  ["screen", "Full screen"],
  ["window", "Window"],
  ["area", "Area"],
] as const;
type Mode = (typeof modes)[number][0];
type Box = { x: number; y: number; w: number; h: number };
type State = "idle" | "recording" | "paused";

const SUNSET = 24_000; // how long the sun takes to go down, in milliseconds
const two = (n: number) => String(n).padStart(2, "0");
const clock = (ms: number) => `${two(Math.floor(ms / 60_000))}:${two(Math.floor(ms / 1000) % 60)}`;

/** Where the corners go for a mode, seen from the top left of the desktop. */
function boxFor(mode: Mode, root: HTMLElement): Box {
  const desk = root.getBoundingClientRect();
  const target = mode === "screen" ? desk : root.querySelector(`[data-frame="${mode}"]`)!.getBoundingClientRect();
  // They stand a little outside; around the sun they keep the proportions of the logo.
  const gap = mode === "area" ? target.width * 0.55 : mode === "window" ? 10 : desk.x > 10 ? 9 : 5;
  return { x: target.x - desk.x - gap, y: target.y - desk.y - gap, w: target.width + 2 * gap, h: target.height + 2 * gap };
}

/**
 * The first screen of the page plays the part of a desktop, and this is Quitecap on it.
 * It only plays along: nothing on the visitor's computer is recorded.
 * What it can frame carries `data-frame="window"` or `data-frame="area"`.
 */
export function Recorder({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const latest = useRef<Mode>("window");
  const [mode, setMode] = useState<Mode>("window");
  const [webcam, setWebcam] = useState(true);
  const [state, setState] = useState<State>("idle");
  const [time, setTime] = useState(0);
  const [stopped, setStopped] = useState<string | null>(null);
  const [frame, setFrame] = useState<Box | null>(null);
  const [gliding, setGliding] = useState(false); // to a new mode, but not while the page changes its size
  const [drawn, setDrawn] = useState<Box | null>(null); // an area the visitor has dragged
  const [from, setFrom] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const desk = root.current!;
    const watch = new ResizeObserver(() => {
      setGliding(false);
      setDrawn(null);
      setFrame(boxFor(latest.current, desk));
    });
    watch.observe(desk);
    watch.observe(desk.querySelector('[data-frame="window"]')!);
    return () => watch.disconnect();
  }, []);

  const choose = (next: Mode) => {
    latest.current = next;
    setMode(next);
    setGliding(true);
    setFrame(boxFor(next, root.current!));
  };

  useEffect(() => {
    if (state !== "recording") return;
    let last = performance.now();
    const tick = setInterval(() => {
      const now = performance.now();
      const passed = now - last;
      last = now;
      setTime((t) => t + passed);
    }, 200);
    return () => clearInterval(tick);
  }, [state]);

  const start = () => {
    setTime(0);
    setStopped(null);
    setState("recording");
  };
  const stop = () => {
    setStopped(clock(time));
    setTime(0);
    setState("idle");
  };

  const point = (e: PointerEvent) => {
    const desk = root.current!.getBoundingClientRect();
    return { x: Math.min(Math.max(e.clientX - desk.x, 0), desk.width), y: Math.min(Math.max(e.clientY - desk.y, 0), desk.height) };
  };
  const drag = (e: PointerEvent) => {
    if (!from) return;
    const to = point(e);
    setDrawn({ x: Math.min(from.x, to.x), y: Math.min(from.y, to.y), w: Math.abs(to.x - from.x), h: Math.abs(to.y - from.y) });
  };

  const area = mode === "area";
  const box = (area && drawn) || frame;
  const idle = state === "idle";
  return (
    <section
      ref={root}
      className={styles.desk}
      data-mode={mode}
      data-state={state}
      data-webcam={webcam ? "on" : "off"}
      style={{ "--set": Math.min(1, time / SUNSET) } as CSSProperties}
    >
      {children}

      {area && idle && (
        <div
          className={styles.canvas}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            setFrom(point(e));
          }}
          onPointerMove={drag}
          onPointerUp={() => {
            setFrom(null);
            if (drawn && (drawn.w < 24 || drawn.h < 24)) setDrawn(null); // a click, not an area
          }}
        />
      )}

      {box && (
        <div
          className={styles.frame}
          data-gliding={(gliding && !from) || undefined}
          style={{ "--x": `${box.x}px`, "--y": `${box.y}px`, "--w": `${box.w}px`, "--h": `${box.h}px` } as CSSProperties}
          aria-hidden="true"
        >
          <div className={styles.clip}>
            <i className={styles.shade} />
          </div>
          <i className={styles.corner} />
          <i className={styles.corner} />
          <i className={styles.corner} />
          <i className={styles.corner} />
          <span className={styles.size}>
            {Math.round(box.w)} × {Math.round(box.h)}
          </span>
        </div>
      )}

      <div className={styles.dock}>
        <div className={styles.bars}>
          <div className={styles.bar} inert={!idle}>
            <fieldset className={styles.modes} disabled={!idle} style={{ "--i": modes.findIndex(([id]) => id === mode) } as CSSProperties}>
              <legend className="sr-only">What to record</legend>
              {modes.map(([id, label]) => (
                <label key={id}>
                  <input type="radio" name="mode" className="sr-only" checked={mode === id} onChange={() => choose(id)} />
                  <Icon name={id} size={18} />
                  {label}
                </label>
              ))}
            </fieldset>
            <button type="button" className={styles.webcam} aria-pressed={webcam} aria-label="Webcam" title="Webcam" onClick={() => setWebcam(!webcam)}>
              <Icon name="webcam" />
            </button>
            <button type="button" className={styles.record} onClick={start}>
              <i /> Record
            </button>
          </div>
          <div className={styles.running} inert={idle}>
            <i className={styles.dot} />
            <span className={styles.time}>{clock(time)}</span>
            <button type="button" aria-label={state === "paused" ? "Resume" : "Pause"} onClick={() => setState(state === "paused" ? "recording" : "paused")}>
              <svg width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d={state === "paused" ? "M3 1.5v11l9-5.5z" : "M3 1h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM9 1h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"} />
              </svg>
            </button>
            <button type="button" className={styles.stop} onClick={stop}>
              Stop
            </button>
          </div>
        </div>
        <p className={styles.note} role="status">
          {stopped && idle ? `Stopped at ${stopped}. The app would now save it in Downloads/Quitecap.` : "Try it. Nothing on your screen is really recorded."}
        </p>
      </div>
    </section>
  );
}
