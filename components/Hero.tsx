import Image from "next/image";
import SocialLinks from "@/components/SocialLinks";
import { resumeUrl } from "@/lib/site";

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 bg-plum text-white">
      <div className="mx-auto grid max-w-6xl md:grid-cols-[1.15fr_1fr] md:gap-10 md:px-6 lg:gap-14 lg:px-8">
        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 md:px-0 md:py-20 lg:py-24">
          <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.03em]">
            Peter Essibu
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug font-medium text-balance md:text-2xl">
            AI engineer in Accra, building agents and RAG products that people
            use.
          </p>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-white/80">
            I&apos;ve shipped LLM products to 1,000+ users and built a
            self-hosted multi-agent platform. I work across Python back ends and
            Next.js front ends, and my sales background means I build for what
            users actually need.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-md bg-white px-5 text-base font-semibold text-plum transition-colors hover:bg-putty focus-visible:outline-white"
            >
              View resume
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="relative aspect-5/4 w-full md:aspect-auto md:min-h-[440px]">
          <Image
            src="/images/Hero/image.png"
            alt="Peter Essibu, smiling, in a purple shirt"
            fill
            preload
            sizes="(max-width: 768px) 100vw, 520px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
