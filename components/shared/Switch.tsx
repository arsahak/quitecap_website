export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <input
      type="checkbox"
      role="switch"
      aria-label={label}
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="relative h-[22px] w-9 flex-none cursor-pointer appearance-none rounded-full bg-ink/22 transition-colors before:absolute before:top-[3px] before:left-[3px] before:size-4 before:rounded-full before:bg-white before:transition-transform before:duration-300 before:ease-out checked:bg-blue checked:before:translate-x-3.5"
    />
  );
}
