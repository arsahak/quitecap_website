import { EditorDemo } from "./EditorDemo";
import { Lesson } from "./Lesson";
import { Teacher } from "./Teacher";

export function Editing() {
  return (
    <section id="editing" className="section column">
      <div className="grid grid-cols-1 items-center gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
        <div>
          <h2 className="h2">Fix it after recording.</h2>
          <p className="mt-5 max-w-[31em] text-pretty text-muted">
            Your screen, your webcam, your voice and the sound of the computer are recorded separately. So you can still change each of them when the
            recording is over.
          </p>
          <ul className="mt-7 grid max-w-[31em] gap-3.5">
            {[
              ["Cut the start and the end", "and keep only the part that matters."],
              ["Move the webcam", "when it covers something, or leave it out."],
              ["Turn up your voice", "and turn down the music behind it."],
            ].map(([strong, rest]) => (
              <li key={strong} className="text-pretty text-muted">
                <strong className="font-semibold text-ink">{strong}</strong> {rest}
              </li>
            ))}
          </ul>
        </div>
        <EditorDemo screen={<Lesson id="editor-lesson" className="size-full" />} webcam={<Teacher id="editor-teacher" className="size-full" />} />
      </div>
    </section>
  );
}
