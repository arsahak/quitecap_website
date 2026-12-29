import { Link } from "@/components/shared/Link";
import { Icon } from "@/components/shared/Icon";
import { plans } from "@/lib/site";

/** Both plans lie in one tray, like the choices in the app: the one that has more is raised. */
export function Pricing() {
  return (
    <section id="pricing" className="section column">
      <div className="mb-7 grid items-end gap-x-12 gap-y-3 md:mb-10 md:grid-cols-[1.3fr_1fr]">
        <h2 className="h2">
          Record for free. <span className="block">Pay when you need more.</span>
        </h2>
        <p className="max-w-[31em] text-balance text-muted">Both plans work on Mac and Windows, and both keep your recordings on your own computer.</p>
      </div>
      <ul className="grid grid-cols-1 rounded-[28px] bg-panel p-2 md:grid-cols-2">
        {plans.map(({ name, price, period, link, first, includes }) => (
          <li key={name} className={`rounded-[20px] px-5 pt-6 pb-7 sm:px-[clamp(24px,3.4vw,44px)] sm:pt-8 sm:pb-10 ${price ? "bg-raised shadow-window" : ""}`}>
            <h3 className="text-[22px] leading-tight font-semibold tracking-tight">{name}</h3>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-5 border-b border-line pb-7">
              <p className="flex items-center gap-3">
                <span className="-ml-[0.04em] text-[clamp(50px,6.4vw,84px)] leading-[0.9] font-semibold tracking-[-0.05em] tabular-nums">{price}</span>
                <span className="leading-tight">
                  <span className="block text-[19px] font-semibold">BDT</span>
                  <span className="block text-[15px] text-muted">{period}</span>
                </span>
              </p>
              {link ? (
                <Link href={link} className="button flex-none">
                  {price ? `Get ${name}` : "Download"}
                </Link>
              ) : (
                <span className="flex-none rounded-xl bg-panel px-4 py-2.5 text-[15px] leading-none font-medium text-muted">Coming soon</span>
              )}
            </div>
            <p className="mt-6 font-semibold">{first}</p>
            <ul className="mt-4 grid gap-3.5">
              {includes.map(({ icon, text }) => (
                <li key={text} className="flex gap-3.5 leading-normal text-pretty">
                  <span className="mt-[3px] flex-none text-blue">
                    <Icon name={icon} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
