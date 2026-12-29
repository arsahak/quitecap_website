"use client";

import { useState, useSyncExternalStore } from "react";
import { Choice } from "@/components/shared/Choice";

/** The keys the app starts with. They stand in its electron/lib/settings.js. */
const shortcuts = [
  ["Start or stop recording", "6"],
  ["Pause or resume", "7"],
  ["Screenshot of the screen", "1"],
  ["Screenshot of an area", "2"],
];
const systems = [
  ["mac", "Mac"],
  ["windows", "Windows"],
] as const;
type System = (typeof systems)[number][0];
const held = { mac: [["⌘", "Command"], ["⇧", "Shift"]], windows: [["Ctrl", "Control"], ["Shift", "Shift"]] };

const never = () => () => {};

function Key({ children, name }: { children: string; name?: string }) {
  return (
    <kbd
      aria-label={name}
      className="grid h-11 min-w-11 place-items-center rounded-xl bg-raised px-2.5 font-sans text-[16px] font-semibold shadow-[0_0_0_1px_var(--line),0_3px_0_var(--line)] sm:h-14 sm:min-w-14 sm:px-3 sm:text-[19px]"
    >
      {children}
    </kbd>
  );
}

export function Shortcuts() {
  // The visitor's own computer, until they choose the other one. The server cannot know it and says Mac.
  const own = useSyncExternalStore<System>(never, () => (/win/i.test(navigator.platform) ? "windows" : "mac"), () => "mac");
  const [chosen, setChosen] = useState<System | null>(null);
  const system = chosen ?? own;

  return (
    <section id="shortcuts" className="section column">
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
        <div>
          <h2 className="h2">Start without looking for a window.</h2>
          <p className="mt-5 max-w-[31em] text-pretty text-muted">These keys work in every app. If one of them is taken, choose your own in the settings.</p>
          <Choice label="Your computer" options={systems} value={system} onChange={setChosen} className="mt-7 w-fit rounded-xl bg-panel" />
        </div>
        <dl>
          {shortcuts.map(([name, key]) => (
            <div key={name} className="flex items-center justify-between gap-5 border-b border-line py-5 first:pt-0 last:border-0">
              <dt className="text-[17px] leading-snug font-medium tracking-tight text-balance sm:text-[19px]">{name}</dt>
              <dd className="flex flex-none gap-1.5 sm:gap-2">
                {held[system].map(([sign, spoken]) => (
                  <Key key={spoken} name={spoken}>
                    {sign}
                  </Key>
                ))}
                <Key>{key}</Key>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
