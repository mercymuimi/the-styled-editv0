"use client";

import Link from "next/link";
import {
  Tag,
  Shirt,
  Users,
  PenSquare,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import FadeUp from "@/components/animations/FadeUp";

const pillars = [
  {
    number: "01",
    title: "Curate",
    phrase: "Thoughtfully sourced thrift, selected for character.",
    href: "/edit",
    icon: Tag,
  },
  {
    number: "02",
    title: "Style",
    phrase: "Personal styling and wardrobe direction.",
    href: "/styling",
    icon: Shirt,
  },
  {
    number: "03",
    title: "Connect",
    phrase: "Events and gatherings for the community.",
    href: "#community",
    icon: Users,
  },
  {
    number: "04",
    title: "Create",
    phrase: "Editorial stories and cultural conversations.",
    href: "/journal",
    icon: PenSquare,
  },
];

// Border logic per card, indexed by position in the 4-item grid.
// Grid is 1 col on mobile, 2 cols at sm, 4 cols at lg — each breakpoint
// needs a different combination of top/left dividers depending on which
// row/column a card lands in, so this is spelled out explicitly rather
// than inferred from a single shared ternary.
const pillarBorders = [
  "", // 01 — always first cell, no dividers
  "border-t border-(--border) sm:border-t-0 sm:border-l", // 02 — stacks under 01 on mobile; sits beside it from sm up
  "border-t border-(--border) lg:border-t-0 lg:border-l", // 03 — starts row 2 at sm (needs top divider); sits in a single row from lg (needs left divider instead)
  "border-t border-(--border) sm:border-l lg:border-t-0", // 04 — needs both top+left at sm (bottom-right cell of 2x2); left-only from lg
];

export default function House() {
  return (
    <section
      id="house"
      className="border-t border-(--border) py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* INTRO */}
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <span className="text-[10px] uppercase tracking-[0.35em] text-(--primary)">
              The House
            </span>
          </FadeUp>

          <FadeUp>
            <h2 className="mt-4 font-(--font-playfair) text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl">
              A modern fashion house.
            </h2>
          </FadeUp>

          <FadeUp>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-(--muted) md:text-base">
              Built around style, community, creativity and self-expression.
              The Styled Edit brings fashion and lifestyle together for a
              generation defining its own way of living.
            </p>
          </FadeUp>
        </div>

        {/* PILLARS */}
        <div className="mt-12 grid border border-(--border) sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {pillars.map(({ number, title, phrase, href, icon: Icon }, index) => (
            <FadeUp key={title}>
              <Link
                href={href}
                className={`
                  group relative flex min-h-52 flex-col justify-between
                  bg-(--background) p-6
                  transition-colors duration-300
                  hover:bg-(--surface)
                  ${pillarBorders[index]}
                `}
              >
                {/* TOP */}
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-(--primary)">
                    {number}
                  </span>

                  <Icon
                    size={15}
                    strokeWidth={1.2}
                    className="text-(--muted) transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                {/* CONTENT */}
                <div className="mt-10">
                  <h3 className="font-(--font-playfair) text-2xl leading-none">
                    {title}
                  </h3>

                  <p className="mt-3 max-w-50 text-xs leading-5 text-(--muted)">
                    {phrase}
                  </p>
                </div>

                {/* ARROW */}
                <div className="absolute bottom-5 right-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.3}
                    className="text-(--foreground)"
                  />
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>

        {/* CLOSING STATEMENT */}
        <FadeUp>
          <div className="mt-12 flex flex-col gap-7 border-t border-(--border) pt-10 md:flex-row md:items-end md:justify-between lg:mt-14">
            <p className="max-w-2xl font-(--font-playfair) text-3xl leading-[1.05] tracking-[-0.02em] md:text-4xl">
              A house built around{" "}
              <em>style, expression and connection.</em>
            </p>

            <Link
              href="/about"
              className="group inline-flex shrink-0 items-center gap-3 border-b border-(--foreground) pb-2 text-[10px] uppercase tracking-[0.3em] transition-colors hover:border-(--primary) hover:text-(--primary)"
            >
              Discover the house

              <ArrowRight
                size={14}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}