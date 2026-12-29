import { AppDemo } from "./AppDemo";
import { Teacher } from "./Teacher";

const steps = [
  ["Choose", "Take the full screen, one window, or an area you drag with the mouse. Add your voice, the sound of the computer and your webcam."],
  ["Record", "Pause and go on whenever you like, from the small control bar, the menu bar or the keyboard."],
  ["Stop", "The file is saved in your Downloads folder and opens right away, so you can trim it or share it."],
];

export function HowItWorks() {
  return (
    <section id="app" className="section column">
      <div className="mb-7 grid items-end gap-x-12 gap-y-3 md:mb-10 md:grid-cols-[1.3fr_1fr]">
        <h2 className="h2">Choose what to capture and press Record.</h2>
        <p className="max-w-[31em] text-pretty text-muted">Try it here: record something, stop, and look in the library. Nothing on your screen is really captured.</p>
      </div>
      <AppDemo webcam={<Teacher id="app-teacher" className="aspect-square w-full" />} />
      <ol className="mt-8 grid gap-x-12 gap-y-6 md:mt-10 md:grid-cols-3">
        {steps.map(([name, text]) => (
          <li key={name}>
            <h3 className="mb-1 text-[19px] font-semibold tracking-tight">{name}</h3>
            <p className="max-w-[28em] text-pretty text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
