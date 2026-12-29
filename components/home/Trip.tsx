/** The picture that is drawn on in the screenshots part: a note about a school trip, with a map. */
export function Trip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 340" aria-hidden="true" className={`block bg-raised ${className}`}>
      <g className="fill-ink">
        <text x="26" y="52" fontSize="25" fontWeight="600" letterSpacing="-.7">
          Trip to the lake
        </text>
        <text x="26" y="127" fontSize="17" fontWeight="600">
          Bus leaves at 9:00
        </text>
        <text x="26" y="296" fontSize="17" fontWeight="600">
          0161 496 0142
        </text>
      </g>
      <g className="fill-muted" fontSize="15.5">
        <text x="26" y="78">Saturday, 15 May</text>
        <text x="26" y="172">Bring a rain jacket,</text>
        <text x="26" y="194">lunch and good shoes.</text>
        <text x="26" y="268">Questions? Call Ms. Rivera</text>
      </g>
      <path d="M26 230H214" className="stroke-line" strokeWidth="1.5" />

      <svg x="250" width="270" height="340" viewBox="250 0 270 340">
        <path d="M250 0h270v340H250z" className="fill-[light-dark(#e9f0e6,#1c2b3a)]" />
        <path d="M250 40c60 10 70-20 110-40H250zM520 210c-40 0-60 50-40 130h40z" className="fill-[light-dark(#d5e5cd,#22384a)]" />
        <path d="M352 62c34-26 96-24 122 6s10 74-26 92-58 2-88 14-58-10-52-46 18-46 44-66z" className="fill-[light-dark(#a9c6ff,#35508f)]" />
        <path d="M352 62c34-26 96-24 122 6" className="stroke-[light-dark(#c9dcff,#4a68ad)]" strokeWidth="5" strokeLinecap="round" fill="none" transform="translate(2 13)" />
        <g fill="none" strokeLinecap="round" className="stroke-[light-dark(#ffffff,#3a4b66)]">
          <path d="M240 262c60-8 92-34 140-36s90 20 150-14" strokeWidth="13" />
          <path d="M330 350c4-50 14-80 40-122" strokeWidth="8" />
        </g>
        <g className="fill-[light-dark(#8fb584,#3f6478)]">
          {[[284, 214, 9], [302, 206, 7], [276, 196, 7], [494, 84, 9], [506, 102, 7], [288, 60, 9], [306, 50, 6], [496, 262, 8], [280, 306, 8]].map(([x, y, r]) => (
            <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
        <path d="M382 222c-11-13-16-20-16-28a16 16 0 0 1 32 0c0 8-5 15-16 28z" className="fill-blue" />
        <circle cx="382" cy="194" r="5.500" className="fill-on-blue" />
      </svg>
    </svg>
  );
}
