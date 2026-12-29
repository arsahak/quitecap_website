import { useId } from "react";
import { Icon, type IconName } from "./Icon";

/** A row of choices with one highlight that slides to the chosen one, as in the app. options: [id, label, icon?] */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
  className = "",
}: {
  label: string;
  options: readonly (readonly [T, string, IconName?])[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  const name = useId();
  return (
    <fieldset className={`relative grid min-w-0 auto-cols-fr grid-flow-col text-[15px] font-medium ${className}`}>
      <legend className="sr-only">{label}</legend>
      <i
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-xl bg-tint transition-transform duration-400 ease-out"
        style={{ width: `${100 / options.length}%`, transform: `translateX(${options.findIndex(([id]) => id === value) * 100}%)` }}
      />
      {options.map(([id, text, icon]) => (
        <label
          key={id}
          className="relative flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl px-3 whitespace-nowrap transition-colors hover:text-tint-ink has-checked:text-tint-ink has-focus-visible:outline-2 has-focus-visible:outline-blue"
        >
          <input type="radio" name={name} checked={value === id} onChange={() => onChange(id)} className="sr-only" />
          {icon && <Icon name={icon} size={18} />}
          {text}
        </label>
      ))}
    </fieldset>
  );
}
