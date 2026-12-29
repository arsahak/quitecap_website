/** A few spoken sentences: how loud each moment is, from 0 to 9. */
const speech = "0013685742136897531001247986542135786421000135798642357531013689742100";

/** Sound as a row of rounded bars, as the app draws it. */
export function Wave({ className = "" }: { className?: string }) {
  const bars = [...speech].map((loud, i) => {
    const height = 2 + Number(loud) * 4.8;
    return `M${i + 0.5} ${50 - height}v${height * 2}`;
  });
  return (
    <svg viewBox={`0 0 ${speech.length} 100`} preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <path d={bars.join("")} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
