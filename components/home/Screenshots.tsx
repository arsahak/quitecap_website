import { ShotDemo } from "./ShotDemo";
import { Trip } from "./Trip";

const facts = [
  ["Ready to paste", "Every screenshot is saved as a file and copied at the same time. Put it straight into a message."],
  ["Blurred for good", "Blur replaces the pixels in the copy you save, so nothing is left underneath to uncover."],
  ["The original stays", "What you draw goes into a new file. The screenshot itself is never changed."],
];

export function Screenshots() {
  return (
    <section id="screenshots" className="section column">
      <div className="grid grid-cols-1 gap-x-14 gap-y-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]">
        <div className="self-end lg:col-start-2">
          <h2 className="h2">Point at what you mean.</h2>
          <p className="mt-5 max-w-[31em] text-pretty text-muted">
            Take a screenshot and draw on it right away. This one still shows a phone number: press Blur to hide it.
          </p>
        </div>
        <div className="self-center lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ShotDemo>
            <Trip className="w-full" />
          </ShotDemo>
        </div>
        <dl className="grid max-w-[31em] content-start gap-5 lg:col-start-2">
          {facts.map(([name, text]) => (
            <div key={name}>
              <dt className="font-semibold">{name}</dt>
              <dd className="text-pretty text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
