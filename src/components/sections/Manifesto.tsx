"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 xl:gap-32">
          {/* IMAGE */}
          <FadeUp>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Soft editorial glow */}
              <div className="absolute -inset-6 bg-(--primary)/5 blur-3xl" />

              <div className="relative">
                {/* Image */}
                <div className="relative overflow-hidden bg-(--surface)">
                  <Image
                    src="/images/extra11.jpg"
                    alt="The Styled Edit editorial fashion"
                    width={1200}
                    height={1500}
                    className="aspect-4/5 w-full object-cover transition-transform duration-1000 hover:scale-[1.025]"
                  />
                </div>

                {/* Editorial tag */}
                <div className="absolute -right-2 -top-5 z-10 -rotate-6 sm:-right-5">
                  <div className="relative bg-(--background) px-5 py-4 shadow-[0_12px_35px_rgba(0,0,0,0.08)]">
                    <span className="absolute -top-3 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-(--foreground)/20 bg-(--background)" />

                    <div className="mt-2 flex flex-col gap-1">
                      <span className="text-[9px] uppercase tracking-[0.3em] text-(--muted)">
                        Style
                      </span>

                      <span className="text-[9px] uppercase tracking-[0.3em] text-(--muted)">
                        Culture
                      </span>

                      <span className="text-[9px] uppercase tracking-[0.3em] text-(--muted)">
                        Identity
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image metadata */}
                <div className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.25em] text-(--muted)">
                  <span>The Styled Edit</span>

                  <span>Editorial 001</span>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* CONTENT */}
          <div className="max-w-2xl">
            <FadeUp>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-(--primary)" />

                <span className="text-[10px] uppercase tracking-[0.35em] text-(--primary)">
                  The Manifesto
                </span>
              </div>
            </FadeUp>

            <FadeUp>
              <h2 className="mt-7 max-w-xl font-(--font-playfair) text-5xl leading-[0.95] tracking-[-0.035em] sm:text-6xl md:text-7xl">
                More than
                <br />
                what you wear.
              </h2>
            </FadeUp>

            <FadeUp>
              <p className="mt-8 max-w-xl text-xl leading-relaxed text-(--foreground) md:mt-10 md:text-2xl">
                Style is a dialogue between what&apos;s been worn and what&apos;s
                next.
              </p>
            </FadeUp>

            <FadeUp>
              <div className="my-8 h-px w-full max-w-xl bg-(--border) md:my-10" />
            </FadeUp>

            <FadeUp>
              <p className="max-w-xl text-base leading-8 text-(--muted) md:text-lg">
                The Styled Edit is a fashion and lifestyle house shaped by
                Nairobi&apos;s creative pulse — bringing together fashion,
                culture, identity and community.
              </p>
            </FadeUp>

            <FadeUp>
              <p className="mt-5 max-w-xl text-base leading-8 text-(--muted) md:text-lg">
                We curate thrifted pieces, styling experiences and stories
                that make room for individuality, confidence and self-
                expression.
              </p>
            </FadeUp>

            {/* CTA */}
            <FadeUp>
              <Link
                href="#house"
                className="group mt-9 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.28em] text-(--foreground) md:mt-10"
              >
                <span className="border-b border-(--foreground) pb-2 transition-colors duration-300 group-hover:border-(--primary) group-hover:text-(--primary)">
                  Discover the house
                </span>

                <span className="flex h-8 w-8 items-center justify-center border border-(--border) transition-all duration-300 group-hover:border-(--primary) group-hover:bg-(--primary) group-hover:text-white">
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}