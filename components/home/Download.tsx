import { Icon } from "@/components/shared/Icon";
import { downloads, site } from "@/lib/site";
import { desktops } from "./Desktops";

/** The app on the desktop of each system, so everybody recognises their own. The sun goes down on the Mac on the way to the footer, where it is night. */
export function Download() {
  const ready = downloads.some(({ file }) => file);
  return (
    <section id="download" className="section column">
      <div className="mb-7 grid items-end gap-x-12 gap-y-3 md:mb-10 md:grid-cols-[1.3fr_1fr]">
        <h2 className="h2">Get Quitecap for your computer.</h2>
        <p className="max-w-[31em] text-balance text-muted">
          {ready ? `Version ${site.version}. Install it, open it, and press Record.` : "The installers are not out yet. This is what your computer will need."}
        </p>
      </div>
      <ul className="sunset grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        {downloads.map(({ system, file, type, needs, other }) => (
          <li key={system} className="flex flex-col justify-between gap-5 rounded-[28px] bg-panel p-2 pt-5 sm:gap-7 sm:pt-7">
            <div className={`flex items-center justify-between gap-4 px-4 sm:px-6 md:max-lg:flex-col md:max-lg:items-start ${file ? "max-sm:flex-col max-sm:items-stretch" : "max-[350px]:flex-col max-[350px]:items-start"}`}>
              <div>
                <h3 className="text-[26px] leading-tight font-semibold tracking-tight">{system}</h3>
                <p className="mt-1 text-[15px] leading-snug text-pretty text-muted">{needs}</p>
                {other?.file && (
                  <a href={other.file} className="mt-0.5 inline-block rounded-sm text-[15px] leading-snug text-blue underline decoration-current/35 underline-offset-4 transition-colors hover:text-blue-hover hover:decoration-current">
                    {other.label}
                  </a>
                )}
              </div>
              {file ? (
                <a href={file} className="button flex-none gap-2" aria-label={`Download for ${system}`}>
                  <Icon name="down" size={18} /> Download {type}
                </a>
              ) : (
                <span className="flex-none rounded-xl bg-raised px-4 py-2.5 text-[15px] leading-none font-medium text-muted">Coming soon</span>
              )}
            </div>
            {desktops[system]()}
          </li>
        ))}
      </ul>
      {ready && (
        <dl className="mt-6 grid grid-cols-1 gap-x-4 gap-y-5 text-[15px] leading-normal md:grid-cols-2">
          {downloads.map(({ system, first }) => (
            <div key={system} className="px-6 sm:px-8">
              <dt className="font-semibold">The first time on {system === "Mac" ? "a Mac" : system}</dt>
              <dd className="mt-1 max-w-[34em] text-pretty text-muted">{first}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
