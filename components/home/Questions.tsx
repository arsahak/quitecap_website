import { Icon } from "@/components/shared/Icon";

const questions = [
  [
    "What will my computer ask me the first time?",
    "A Mac asks whether Quitecap may record the screen, and whether it may use the microphone and the camera if you turn them on. Allow it in System Settings under Privacy & Security, then open the app again.",
  ],
  [
    "Can it record the sound of my computer?",
    "Yes. It is recorded next to your voice, so you can change the volume of each one afterwards. On a Mac this needs macOS 14.2 or newer.",
  ],
  [
    "How do I stop when I record the full screen on a Mac?",
    "Click Quitecap in the menu bar, or press ⌘ ⇧ 6. On a Mac the control bar would show up in your video, so Quitecap leaves it out when you record the full screen.",
  ],
  [
    "Which files do I get?",
    "Videos are MP4 files with 30 or 60 frames per second. Screenshots are PNG or JPG, and voice recordings are MP3. They open on any computer.",
  ],
  [
    "What happens if the computer crashes while I record?",
    "The next time you open Quitecap, it puts the interrupted recording back together and saves it for you.",
  ],
  ["Can I record only my voice?", "Yes. Choose Voice in the app and turn on the microphone, the sound of the computer, or both."],
];

export function Questions() {
  return (
    <section id="questions" className="section column">
      <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
        <h2 className="h2">Good to know before you start.</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question} name="questions" className="group border-b border-line first:-mt-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-[19px] leading-snug font-medium tracking-tight transition-colors hover:text-tint-ink [&::-webkit-details-marker]:hidden">
                {question}
                <span className="text-muted transition-transform duration-300 ease-out group-open:rotate-45">
                  <Icon name="plus" />
                </span>
              </summary>
              <p className="max-w-[36em] pr-10 pb-6 text-pretty text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
