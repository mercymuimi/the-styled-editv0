"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { heroLooks } from "@/data/herolooks";

// Visible on phones; on devices with a cursor, shown only on hover or keyboard focus
const arrow =
  "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-(--foreground) backdrop-blur-sm transition-all duration-500 hover:bg-(--primary) hover:text-white [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100";

export default function HeroLookCarousel() {
  const [current, setCurrent] = useState(0);
  const look = heroLooks[current];
  const total = heroLooks.length;

  const previous = () => setCurrent((i) => (i - 1 + total) % total);
  const next = () => setCurrent((i) => (i + 1) % total);

  return (
    <div className="group relative h-[58vh] max-h-140 w-full overflow-hidden rounded-3xl bg-(--border) sm:h-130 md:h-145 md:max-h-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={look.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {/* Slow zoom in on hover, slow zoom out on leaving */}
          <Image
            src={look.image}
            alt={look.title}
            fill
            priority={current === 0}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-[scale] duration-[4000ms] ease-out group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft shade so the text stays readable */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/75 to-transparent" />

      {/* Title on the left, button on the right */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-6">
        <h2 className="font-(family-name:--font-playfair) text-2xl text-white sm:text-3xl">
          {look.title}
        </h2>

        <Link
          href={`/edit/${look.editSlug}#${look.lookId}`}
          className="group/link inline-flex items-center gap-2 rounded-full bg-(--primary) px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-(--primary-dark)"
        >
          View the look
        </Link>
      </div>

      <button
        type="button"
        onClick={previous}
        aria-label="Previous look"
        className={`${arrow} left-4`}
      >
        <ChevronLeft size={18} />
      </button>

      <button
        type="button"
        onClick={next}
        aria-label="Next look"
        className={`${arrow} right-4`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}