import { Link } from "@/components/shared/Link";
import { hills, pines, stars } from "@/components/home/landscape-shapes";
import { Icon } from "@/components/shared/Icon";
import { Logo } from "@/components/shared/Logo";
import { downloads, site } from "@/lib/site";

const groups: { title: string; links: (readonly [href: string, label: string])[] }[] = [
  {
    title: "The app",
    links: [
      ["/#app", "How it works"],
      ["/#editing", "Recording"],
      ["/#screenshots", "Screenshots"],
      ["/#shortcuts", "Shortcuts"],
    ],
  },
  {
    title: "Good to know",
    links: [
      ["/blog", "Blog"],
      ["/#questions", "Questions"],
      ["/#privacy", "Privacy"],
    ],
  },
  { title: "Download", links: downloads.map(({ system }) => ["/#download", system] as const) },
];

/** The sun is down: the lake at night, in the light theme too. So the colours in here are always those of the dark theme. */
export function Footer() {
  return (
    <footer className="relative isolate m-2 overflow-hidden rounded-3xl bg-linear-to-b from-[#0a1230] to-[#26366f] text-ink [--blue:#7ea0ff] [--ink:#edf1fb] [--muted:#a4aec9] [--red:#f0555c] [--side:14px] sm:m-3.5 sm:rounded-[28px] sm:[--side:20px]">
      {/* The stars stay below the words, in the free sky above the hills. */}
      <svg viewBox="0 60 1600 330" preserveAspectRatio="xMaxYMin slice" fill="#fff" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-1 h-[190px] w-full opacity-75 sm:h-[clamp(190px,18vw,290px)]">
        {stars.map(([x, y, r]) => (
          <circle key={`${x} ${y}`} cx={x} cy={y} r={r} />
        ))}
      </svg>
      <svg viewBox="0 570 1600 170" preserveAspectRatio="xMinYMax slice" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-1 h-[150px] w-full sm:h-[clamp(130px,12vw,210px)]">
        <path d={hills.far} fill="#1d2b5e" />
        <path d={hills.middle} fill="#141f49" />
        <path d={hills.near} fill="#0c1433" />
        <path d={pines} fill="#0c1433" />
      </svg>

      <div className="column pt-12 pb-[180px] sm:pt-[clamp(56px,6vw,84px)] sm:pb-[clamp(190px,18vw,290px)]">
        <div className="grid gap-x-14 gap-y-10 max-lg:text-center lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-lg text-[22px] font-semibold tracking-tight">
              <Logo size={30} /> {site.name}
            </Link>
            <p className="mt-4 max-w-[24em] text-pretty text-muted max-lg:mx-auto max-lg:max-w-[28em] max-lg:text-balance">
              Record your screen, your voice and your webcam on Mac and Windows. Everything stays on your own computer.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {groups.map(({ title, links }) => (
              <div key={title} className="max-sm:last:col-span-2">
                <h2 className="mb-2 font-semibold">{title}</h2>
                <ul className="lg:-ml-2.5">
                  {links.map(([href, label]) => (
                    <li key={label}>
                      <Link href={href} className="inline-block rounded-lg px-2.5 py-1 text-muted transition-colors hover:bg-white/8 hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-10 max-sm:justify-center max-sm:text-center gap-y-1.5 border-t border-white/12 pt-6 text-[15px] text-muted">
          <p className="text-balance">Copyright © 2027 All Rights Reserved by {site.name}.</p>
          <p className="flex items-center gap-0.5">
            <span className="text-red">
              <Icon name="heart" size={17} solid />
            </span>
            <span>
              Product by{" "}
              <a href={site.companyUrl} target="_blank" rel="noopener" className="rounded-sm underline decoration-white/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-current">
                {site.company}
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
