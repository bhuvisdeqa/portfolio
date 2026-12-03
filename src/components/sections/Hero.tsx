import Image from "next/image";
import portrait from "@/assets/portrait.webp";
import { clientLogos, site } from "@/data/site";
import { Container } from "@/components/ui/primitives";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mist pt-24 sm:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_45%_at_15%_20%,rgba(217,119,87,0.14),transparent_70%),radial-gradient(40%_45%_at_85%_35%,rgba(157,23,77,0.10),transparent_70%)]"
      />
      <Container className="relative flex flex-col items-center text-center">
        {/* Arch portrait — shrinks into the header pill on scroll (see Header.tsx) */}
        <div id="hero-portrait" className="relative origin-top will-change-transform">
          <div className="h-[14.5rem] w-44 overflow-hidden rounded-t-full rounded-b-[1.75rem] border-[6px] border-white shadow-[0_24px_50px_-24px_rgba(157,23,77,0.55)] ring-1 ring-rose-200 sm:h-[17rem] sm:w-52">
            <Image
              src={portrait}
              alt={`Portrait of ${site.name}`}
              priority
              sizes="(min-width: 640px) 12rem, 10rem"
              className="size-full object-cover object-[center_25%]"
            />
          </div>
          <span
            aria-label="Available for work"
            role="img"
            className="absolute right-4 top-8 size-4 rounded-full bg-emerald-500 ring-4 ring-white sm:right-5 sm:top-10"
          />
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.1em] whitespace-nowrap min-[400px]:tracking-[0.18em] text-rose-900/60 sm:text-xs">
          {site.name} <span className="mx-1">·</span> {site.availability}
        </p>

        <h1 className="mt-5 text-ink">
          <span className="text-gradient-accent block pb-1 font-serif text-[clamp(4rem,18vw,11.5rem)] italic leading-[0.85] tracking-[-0.02em]">
            {site.heroLines[0]}
          </span>
          <span className="mt-2 block font-display text-[clamp(1.75rem,7.5vw,5rem)] font-medium leading-none tracking-[-0.04em]">
            {site.heroLines[1]}
          </span>
        </h1>
      </Container>

      {/* Client strip */}
      <div className="mt-14 border-t border-ink/10 py-6 sm:mt-20">
        <Container>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5" aria-label="Clients">
            {clientLogos.map((c) => (
              <li key={c.name} className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg bg-white p-1 ring-1 ring-ink/10 sm:size-9">
                  {c.logo ? (
                    <Image src={c.logo} alt="" sizes="36px" className="h-auto max-h-full w-auto max-w-full object-contain" />
                  ) : (
                    <span className="text-[11px] font-bold tracking-tight text-ink">{c.monogram}</span>
                  )}
                </span>
                <span className="min-w-0 text-left leading-tight">
                  <span className="block text-[12px] font-medium text-ink min-[400px]:text-[13px] sm:text-sm">{c.name}</span>
                  <span className="mt-0.5 block text-[10px] text-ink/45 sm:text-[11px]">{c.person}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
