import styles from "./Lesson.module.css";

const blue = [[186, 214, 3.2], [203, 203, 4], [198, 184, 2.6], [222, 193, 3], [216, 169, 3.6], [240, 178, 2.6], [232, 150, 3], [255, 160, 3.4], [206, 148, 2.2], [250, 134, 2.4], [272, 145, 2.6], [226, 130, 2]];
const violet = [[290, 226, 3], [306, 216, 3.6], [302, 199, 2.4], [323, 205, 2.8], [318, 186, 3], [338, 191, 2.2], [331, 172, 2.4]];

/** The dots get fainter on their way up. */
const Scattered = ({ dots, top, color }: { dots: number[][]; top: number; color: string }) => (
  <g fill={color}>
    {dots.map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} opacity={Math.min(1, 0.45 + (y - top) / 130)} className={styles.dot} style={{ animationDuration: `${3 + (i % 4) * 0.7}s` }} />
    ))}
  </g>
);

/**
 * What is being recorded on this page: a short lesson, so that there is something to see.
 * `id` keeps the gradients of two lessons on one page apart.
 */
export function Lesson({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 560 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`${styles.lesson} ${className}`}>
      <defs>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--ground-1)" />
          <stop offset=".16" stopColor="var(--ground-2)" />
        </linearGradient>
        <radialGradient id={`${id}-air`} gradientUnits="userSpaceOnUse" cx="250" cy="1010" r="870">
          <stop offset=".83" stopColor="var(--blue-light)" stopOpacity=".34" />
          <stop offset="1" stopColor="var(--blue-light)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-200" y="-200" width="960" height="730" fill="var(--board)" />
      <circle cx="250" cy="1010" r="870" fill={`url(#${id}-air)`} />
      <circle cx="250" cy="1010" r="722" fill={`url(#${id}-ground)`} />
      <text x="30" y="54" fontSize="28" fontWeight="600" letterSpacing="-.9" fill="var(--ink)">
        Why is a sunset red?
      </text>
      <g strokeWidth="5" strokeLinecap="round" fill="none">
        <path stroke="var(--blue-light)" d="M96 222h56M163 222h9" />
        <path stroke="#9b84e4" d="M96 236h160M267 236h10" />
        <path stroke="var(--red-light)" d="M96 250h242" />
        <path stroke="#fff" strokeOpacity=".6" strokeWidth="3" pathLength="1" d="M96 250h242" className={styles.ray} />
      </g>
      <Scattered dots={blue} top={125} color="var(--blue-light)" />
      <Scattered dots={violet} top={165} color="#9b84e4" />
      <circle cx="56" cy="236" r="26" fill="var(--red-light)" />
      <g transform="translate(368 250)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round">
        <path d="M-19 0C-9-13 9-13 19 0 9 13-9 13-19 0z" fill="var(--board)" />
        <circle r="5.5" fill="var(--ink)" stroke="none" />
      </g>
      <g fontSize="16.5" fill="var(--muted)">
        <text x="290" y="128">Blue light scatters</text>
        <text x="96" y="286">Red light reaches you</text>
      </g>
    </svg>
  );
}
