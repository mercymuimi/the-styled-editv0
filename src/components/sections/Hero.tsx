"use client";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import HeroLookCarousel from "@/components/sections/HeroLookCarousel";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-12">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* LEFT CONTENT */}
          <div>
            <FadeUp>
              <div className="flex items-center gap-4">
                <span className="text-xs uppercase tracking-[0.35em] text-(--primary)">
                  A Nairobi Fashion House
                </span>
              </div>
            </FadeUp>

            <FadeUp>
              <h1 className="mt-6 font-(family-name:--font-playfair) text-[clamp(3.5rem,8vw,7rem)] leading-[0.98] tracking-tight text-(--foreground) sm:mt-8">
                Fashion.
                <br />
                Culture.
                <br />
                <span className="italic text-(--primary)">Lifestyle.</span>
              </h1>
            </FadeUp>

            <FadeUp>
              <p className="mt-8 max-w-lg text-base leading-[1.8] text-(--muted) md:text-lg">
                A curated edit of thrifted fashion, personal styling and modern
                living — for a generation rewriting what secondhand means, one
                piece at a time.
              </p>
            </FadeUp>

            <FadeUp>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Button
                  href="/edit"
                  className="rounded-full px-8 py-4 text-center text-xs uppercase tracking-[0.2em]"
                >
                  Explore The Edit
                </Button>

                <Button
                  href="/community"
                  variant="secondary"
                  className="rounded-full border border-(--foreground) px-8 py-4 text-center text-xs uppercase tracking-[0.2em]"
                >
                  Join our community
                </Button>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT: LOOKS */}
          <FadeUp>
            <HeroLookCarousel />
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}