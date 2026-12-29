const places = [
  "top-0 left-0 border-t-3 border-l-3 rounded-tl-[9px]",
  "top-0 right-0 border-t-3 border-r-3 rounded-tr-[9px]",
  "bottom-0 right-0 border-b-3 border-r-3 rounded-br-[9px]",
  "bottom-0 left-0 border-b-3 border-l-3 rounded-bl-[9px]",
];

/** The four corners of a viewfinder, around whatever is captured. They fill the positioned element they stand in. */
export function Corners({ className = "size-5" }: { className?: string }) {
  return places.map((place) => <i key={place} className={`absolute border-current ${place} ${className}`} />);
}
