"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HeroSlide } from "@/lib/cms/content";

/** Mobile hero posters: swipe with a finger, auto-advances every 5s until touched. */
export default function HeroPosterCarousel({ slides }: { slides: HeroSlide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Track which poster is in view.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const el = track.current;
      if (!el) return;
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, 5000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const go = (i: number) => {
    setPaused(true);
    track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });
  };

  return (
    <div aria-roledescription="carousel" aria-label="Latest from International Eye Hospital">
      <div
        ref={track}
        onPointerDown={() => setPaused(true)}
        className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => {
          const img = <Image src={slide.src} alt={slide.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />;
          const cls = "relative block aspect-video w-full shrink-0 snap-center overflow-hidden rounded-2xl bg-[#f5f6fa]";
          return slide.href ? (
            <Link key={`${slide.src}-${i}`} href={slide.href} className={cls} aria-label={slide.alt}>
              {img}
            </Link>
          ) : (
            <div key={`${slide.src}-${i}`} className={cls}>
              {img}
            </div>
          );
        })}
      </div>
      {slides.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show poster ${i + 1} of ${slides.length}`}
              aria-current={i === index || undefined}
              className={`h-2 rounded-full transition-colors ${i === index ? "w-7 bg-[#e62d26]" : "w-2 bg-[#c0c7dc]"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
