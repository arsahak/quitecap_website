import { glitter, hills, pines, stars, waves } from "./landscape-shapes";
import styles from "./Landscape.module.css";

/**
 * A lake between hills with a red sun, the record dot of the logo.
 * `--set` on an element around it lets the sun go down: 0 is up, 1 is gone.
 * `id` keeps the gradients of two landscapes on one page apart.
 * `small` is for a little picture of it, which shows the same on every screen.
 */
export function Landscape({ id, small, className = "" }: { id: string; small?: boolean; className?: string }) {
  const url = (name: string) => `url(#${id}-${name})`;
  const down = { x1: 0, x2: 0, gradientUnits: "userSpaceOnUse" } as const;
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      data-small={small}
      className={`${styles.scene} ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-sky`} {...down} y1="0" y2="740">
          <stop stopColor="var(--sky-1)" />
          <stop offset=".42" stopColor="var(--sky-2)" />
          <stop offset=".78" stopColor="var(--sky-3)" />
          <stop offset="1" stopColor="var(--sky-4)" />
        </linearGradient>
        <linearGradient id={`${id}-evening`} {...down} y1="0" y2="740">
          <stop stopColor="var(--evening-1)" />
          <stop offset=".6" stopColor="var(--evening-2)" />
          <stop offset="1" stopColor="var(--evening-3)" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor="var(--glow)" stopOpacity=".62" />
          <stop offset=".3" stopColor="var(--glow)" stopOpacity=".25" />
          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-far`} {...down} y1="560" y2="740">
          <stop stopColor="var(--far-1)" />
          <stop offset="1" stopColor="var(--far-2)" />
        </linearGradient>
        <linearGradient id={`${id}-middle`} {...down} y1="640" y2="740">
          <stop stopColor="var(--middle-1)" />
          <stop offset="1" stopColor="var(--middle-2)" />
        </linearGradient>
        <linearGradient id={`${id}-near`} {...down} y1="670" y2="740">
          <stop stopColor="var(--near-1)" />
          <stop offset="1" stopColor="var(--near-2)" />
        </linearGradient>
        <linearGradient id={`${id}-water`} {...down} y1="740" y2="1000">
          <stop stopColor="var(--water-1)" />
          <stop offset=".4" stopColor="var(--water-2)" />
          <stop offset="1" stopColor="var(--water-3)" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} {...down} y1="740" y2="860">
          <stop stopColor="#fff" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-mirror`} maskUnits="userSpaceOnUse" x="0" y="740" width="1600" height="260">
          <rect y="740" width="1600" height="260" fill={url("fade")} />
        </mask>
      </defs>

      {/* The sky goes on above the canvas, for places that are taller than the landscape. */}
      <rect y="-1400" width="1600" height="2142" fill={url("sky")} />
      <rect y="-1400" width="1600" height="2142" fill={url("evening")} className={styles.evening} />
      <g fill="#fff" className={styles.stars}>
        {stars.map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      <ellipse cx="800" cy="700" rx="560" ry="250" fill={url("glow")} />
      <circle cx="800" cy="690" r="46" fill="var(--sun)" className={styles.sun} />
      <circle cx="800" cy="690" r="46" fill="none" data-frame="area" />

      <g id={`${id}-land`} className={styles.land}>
        <path d={hills.far} fill={url("far")} />
        <path d={hills.middle} fill={url("middle")} />
        <path d={hills.near} fill={url("near")} />
        <path d={pines} fill="var(--pine)" />
      </g>

      <rect y="740" width="1600" height="261" fill={url("water")} />
      <g mask={url("mirror")}>
        <use href={`#${id}-land`} transform="matrix(1 0 0 -.8 0 1332)" />
      </g>
      <path d={waves} stroke="var(--wave)" strokeWidth="2" strokeLinecap="round" />
      <g fill="var(--sun)" className={styles.glitter}>
        {glitter.map(([x, y, w, h, strength]) => (
          <rect key={y} x={x - w / 2} y={y} width={w} height={h} rx={h / 2} opacity={strength} />
        ))}
      </g>

      <g className={styles.sailing}>
        <g className={styles.boat}>
          <path d="M0-46V-4H26C24-22 14-38 0-46z" fill="var(--sail)" />
          <path d="M-4-38V-4H-20C-18-18-13-30-4-38z" fill="var(--sail)" opacity=".75" />
          <path d="M-24 0H30L22 9H-16z" fill="var(--pine)" />
        </g>
        <path d="M-14 15H20" stroke="var(--sail)" strokeWidth="2.5" strokeLinecap="round" opacity=".5" />
      </g>
    </svg>
  );
}
