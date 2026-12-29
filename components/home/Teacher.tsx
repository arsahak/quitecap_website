import styles from "./Lesson.module.css";

/** The person in the webcam picture. Drawn on 160 × 160, with room on the sides for a wide picture. */
export function Teacher({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".5" y2="1">
          <stop stopColor="#e8efff" />
          <stop offset="1" stopColor="#a9c4ff" />
        </linearGradient>
      </defs>
      <rect x="-60" width="280" height="160" fill={`url(#${id})`} />
      <g className={styles.head}>
        <path d="M50 82c-3-30 9-48 31-48s34 18 31 48c-1 14 1 25 7 33 3 5-8 9-16 8H59c-8 1-19-3-16-8 6-8 8-19 7-33z" fill="#2a2440" />
      </g>
      <path d="M12 170c0-31 18-45 46-50l23 7 23-7c28 5 46 19 46 50z" fill="#3f6fec" />
      <path d="M58 120l10-3c2 9 24 9 26 0l10 3c-4 13-42 13-46 0z" fill="#2f5bd0" />
      <path d="M69 100h24v17c0 9-24 9-24 0z" fill="#bd8160" />
      <g className={styles.head}>
        <path d="M57.5 74c0-17 9.5-26 23.5-26s23.5 9 23.5 26c0 20-10.5 34.5-23.5 34.5S57.5 94 57.5 74z" fill="#dda27e" />
        <path d="M55.5 80c-3-25 7-39 25.5-39s28.5 14 25.5 39c-2.5-9-6-15-11-19.5-9.5 4.5-23 5.5-32.5 3-4 4-6.5 9.5-7.5 16.5z" fill="#2a2440" />
        <g fill="#2a2440" className={styles.eyes}>
          <ellipse cx="72" cy="79.5" rx="2.3" ry="2.8" />
          <ellipse cx="90.5" cy="79.5" rx="2.3" ry="2.8" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M67.5 73.2c2.3-1.7 5.6-1.9 7.9-.7M87 72.5c2.3-1.2 5.6-1 7.9.7" stroke="#2a2440" strokeWidth="1.7" />
          <path d="M81.5 81.5c1.6 3.4 1.7 5.3-1.2 5.5" stroke="#b9795a" strokeWidth="1.6" />
        </g>
        <path d="M73.5 92.5c4 5.2 11.5 5.2 15.5 0-4.6 1.3-10.9 1.3-15.5 0z" fill="#fff" stroke="#9d4f45" strokeWidth="1.4" strokeLinejoin="round" className={styles.mouth} />
        <g fill="#e58f77" opacity=".5">
          <ellipse cx="65.5" cy="88" rx="4.2" ry="2.6" />
          <ellipse cx="96.5" cy="88" rx="4.2" ry="2.6" />
        </g>
        <g fill="none" stroke="#f7f9ff" strokeLinecap="round">
          <path d="M51 82C48 53 60 37.5 81 37.5S114 53 111 82" strokeWidth="4.6" />
          <path d="M51.5 94c.5 9 7 13.5 16.5 13.5" strokeWidth="2.6" />
        </g>
        <g fill="#f7f9ff">
          <rect x="45.5" y="74" width="11.5" height="21" rx="5.7" />
          <rect x="105" y="74" width="11.5" height="21" rx="5.7" />
        </g>
        <rect x="66" y="104.7" width="10" height="5.8" rx="2.9" fill="#1c2747" />
      </g>
    </svg>
  );
}
