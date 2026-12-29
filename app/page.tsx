import { Download } from "@/components/home/Download";
import { Editing } from "@/components/home/Editing";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Pricing } from "@/components/home/Pricing";
import { Privacy } from "@/components/home/Privacy";
import { Questions } from "@/components/home/Questions";
import { Screenshots } from "@/components/home/Screenshots";
import { Shortcuts } from "@/components/home/Shortcuts";
import { showPricing } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <Editing />
      <Screenshots />
      <Privacy />
      <Shortcuts />
      {showPricing && <Pricing />}
      <Questions />
      <Download />
    </main>
  );
}
