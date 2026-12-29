import { Icon } from "@/components/shared/Icon";

const files = [
  ["video", "Recording 2026-12-29 10-42-08.mp4", "84 MB"],
  ["image", "Screenshot 2026-12-29 10-51-30.png", "1.2 MB"],
  ["mic", "Voice 2026-12-29 11-05-44.mp3", "6.3 MB"],
] as const;

const facts = [
  ["Nothing is uploaded", "Quitecap sends your recordings nowhere. It works just as well without the internet."],
  ["No account needed", "Install it and start. Nobody asks for your name or your email address."],
  ["The webcam starts off", "It switches itself off after every recording, and it is off whenever you open the app."],
  ["A crash costs you little", "Recordings are written to the disk as you go. If the computer stops, Quitecap saves what it has at the next start."],
];

export function Privacy() {
  return (
    <section id="privacy" className="section column">
      <div className="rounded-[28px] bg-panel px-(--side) py-[clamp(34px,4.4vw,60px)] sm:px-[clamp(34px,5vw,72px)]">
        <h2 className="h2 max-w-[15em]">Your recordings stay on your own computer.</h2>
        <div className="mt-8 grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <figure>
            <div className="overflow-hidden rounded-[18px] bg-raised shadow-window">
              <p className="flex items-center gap-2.5 border-b border-line px-5 py-3.5 text-[15px] font-medium">
                <Icon name="folder" /> Downloads <span className="text-muted">/</span> Quitecap
              </p>
              <ul className="px-5 py-2 text-[15px]">
                {files.map(([icon, name, size]) => (
                  <li key={name} className="flex items-center gap-3 py-2.5">
                    <span className="text-blue">
                      <Icon name={icon} />
                    </span>
                    <span className="min-w-0 flex-1 truncate">{name}</span>
                    <span className="text-[14px] whitespace-nowrap text-muted tabular-nums">{size}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mt-4 text-[15px] text-pretty text-muted">
              Ordinary files in an ordinary folder. Choose another one in the settings if you like.
            </figcaption>
          </figure>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {facts.map(([name, text]) => (
              <div key={name}>
                <dt className="mb-1 text-[19px] leading-snug font-semibold tracking-tight">{name}</dt>
                <dd className="text-pretty text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
