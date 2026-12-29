"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/shared/Icon";

const tools = [
  ["arrow", "Arrow"],
  ["box", "Box"],
  ["text", "Text"],
  ["blur", "Blur"],
] as const;
type Tool = (typeof tools)[number][0];
const colors = [
  ["Red", "#e5484d"],
  ["Orange", "#f5a524"],
  ["Green", "#30a46c"],
  ["Blue", "#0a84ff"],
];

/** What is left of the phone number: a few blocks, light and dark, from 0 to 9. */
const blocks = ["3725816342", "6148273519"];

/** The screenshot editor of the app. Every tool has made one mark, and its button puts it on the picture or takes it off. */
export function ShotDemo({ children }: { children: ReactNode }) {
  const [on, setOn] = useState<Record<Tool, boolean>>({ arrow: true, box: true, text: true, blur: false });
  const [color, setColor] = useState(colors[0][1]);
  const seen = (tool: Tool) => `transition-opacity duration-300 ${on[tool] ? "" : "opacity-0"}`;

  return (
    <div className="overflow-hidden rounded-[22px] bg-raised text-[15px] shadow-window">
      <div className="relative">
        {children}
        <svg viewBox="0 0 520 340" aria-hidden="true" className="absolute inset-0 size-full" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
          <g strokeWidth="4" className="transition-[stroke]">
            <path
              d="M446 268L397 229"
              pathLength="1"
              strokeDasharray="1 2"
              strokeDashoffset={on.arrow ? 0 : 1.1}
              className="transition-[stroke-dashoffset] duration-400 ease-out"
            />
            <path d="M390 223.500L407 226L396 240Z" fill={color} strokeWidth="2" className={seen("arrow")} />
            <rect x="17" y="103" width="176" height="36" rx="3" className={seen("box")} />
          </g>
          <text x="409" y="294" fontSize="21" fontWeight="600" fill={color} stroke="none" className={seen("text")}>
            Meet here
          </text>
          <g stroke="none" className={seen("blur")}>
            {blocks.map((row, y) =>
              [...row].map((shade, x) => (
                <rect key={`${x} ${y}`} x={22 + x * 12.5} y={277 + y * 12.5} width="12.6" height="12.6" className="fill-raised [&+rect]:stroke-none" style={{ filter: `brightness(${0.94 - Number(shade) * 0.055})` }} />
              )),
            )}
          </g>
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line p-3 sm:px-4">
        <div role="group" aria-label="Marks on the picture" className="grid grow grid-cols-4 gap-1 sm:grow-0">
          {tools.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={on[id]}
              onClick={() => setOn({ ...on, [id]: !on[id] })}
              className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-1 font-medium max-[350px]:text-[13px] sm:gap-2 sm:px-3 transition-colors hover:text-tint-ink aria-pressed:bg-tint aria-pressed:text-tint-ink"
            >
              <Icon name={id} size={18} />
              {label}
            </button>
          ))}
        </div>
        <fieldset className="flex gap-3 px-2">
          <legend className="sr-only">Colour of the marks</legend>
          {colors.map(([name, value]) => (
            <input
              key={value}
              type="radio"
              name="mark-color"
              aria-label={name}
              checked={color === value}
              onChange={() => setColor(value)}
              className="size-5 cursor-pointer appearance-none rounded-full outline-offset-2 checked:outline-2 checked:outline-blue focus-visible:outline-offset-4"
              style={{ background: value }}
            />
          ))}
        </fieldset>
      </div>
    </div>
  );
}
