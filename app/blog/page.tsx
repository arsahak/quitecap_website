import type { Metadata, ResolvingMetadata } from "next";
import { Link } from "@/components/shared/Link";
import { Landscape } from "@/components/home/Landscape";
import { site } from "@/lib/site";

const description = "Short guides to recording lessons and demos, and to taking screenshots that explain themselves.";

/** What a page says about sharing replaces all the layout says, so the picture has to be taken over from there. */
export async function generateMetadata(_: PageProps<"/blog">, parent: ResolvingMetadata): Promise<Metadata> {
  const images = (await parent).openGraph?.images ?? [];
  return {
    title: "Blog",
    description,
    openGraph: { type: "website", siteName: site.name, title: `${site.name} blog`, description, url: "./", images },
  };
}

/** There are no posts yet, and the page says so. Once there are, their list takes the place of the second sentence. */
export default function Blog() {
  return (
    <main>
      <section className="relative isolate m-2 min-h-[min(calc(100svh-16px),860px)] overflow-hidden rounded-3xl px-3.5 pt-[clamp(132px,19svh,190px)] sm:m-3.5 sm:rounded-[28px] sm:px-5">
        <div className="absolute inset-0 -z-1">
          <Landscape id="blog" />
        </div>
        <div className="mx-auto grid max-w-[640px] justify-items-center text-center">
          <h1 className="h2">The Quitecap blog</h1>
          <p className="mt-4 text-pretty">{description} The first post is not out yet.</p>
          <Link href="/#app" className="button mt-7">
            See how the app works
          </Link>
        </div>
      </section>
    </main>
  );
}
