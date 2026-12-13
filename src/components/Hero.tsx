import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Phone, ShieldCheck } from "lucide-react";
import type { HeroSlide } from "@/lib/cms/content";
import HeroPosterCarousel from "./HeroPosterCarousel";

type Copy = { badge: string; title: string; highlight: string; text: string };

function Headline({ title, highlight }: { title: string; highlight: string }) {
  const i = highlight ? title.indexOf(highlight) : -1;
  if (i < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className="text-[#e62d26]">{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  );
}

function Poster({ slide, priority }: { slide: HeroSlide; priority?: boolean }) {
  const img = (
    <Image
      src={slide.src}
      alt={slide.alt}
      fill
      priority={priority}
      sizes="(max-width: 1024px) 90vw, 560px"
      className="object-cover"
    />
  );
  const cls = "relative block aspect-video overflow-hidden rounded-2xl bg-[#f5f6fa] shadow-lg shadow-black/10 ring-1 ring-black/5";
  return slide.href ? (
    <Link href={slide.href} className={`${cls} transition-transform duration-300 hover:scale-[1.015]`}>
      {img}
    </Link>
  ) : (
    <div className={cls}>{img}</div>
  );
}

export default function Hero({ slides, copy, phone }: { slides: HeroSlide[]; copy: Copy; phone: string }) {
  // Repeat short lists so the scrolling column is always full, then double it for a seamless loop.
  const base = slides.length ? [...slides] : [];
  while (base.length && base.length < 4) base.push(...slides);
  const loop = [...base, ...base];
  const phoneHref = `tel:+${phone.replace(/\D/g, "")}`;
  const duration = `${Math.max(28, base.length * 9)}s`;

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-[#fdf6f5] via-white to-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#fdecea] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[#e8edf7] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20 lg:pt-14">
        {/* Copy */}
        <div className="min-w-0">
          {copy.badge && (
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1a2a6c] shadow-sm ring-1 ring-black/5">
              <ShieldCheck size={15} className="text-[#e62d26]" aria-hidden="true" />
              {copy.badge}
            </p>
          )}
          <h1 className="mt-6 text-[2.35rem] font-bold leading-[1.15] text-[#111827] sm:text-5xl lg:text-[3.4rem]" style={{ fontFamily: "'Merriweather', serif" }}>
            <Headline title={copy.title} highlight={copy.highlight} />
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4b5563] sm:text-lg">{copy.text}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/appointment"
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-[#e62d26] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#e62d26]/25 transition-colors hover:bg-[#c4201a]"
            >
              <CalendarCheck size={17} aria-hidden="true" /> Book Appointment
            </Link>
            <a
              href={phoneHref}
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#1a2a6c] shadow-sm ring-1 ring-black/10 transition hover:ring-[#1a2a6c]/30"
            >
              <Phone size={16} className="text-[#e62d26]" aria-hidden="true" /> {phone}
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-gray-200 pt-7">
            {[
              { v: "2014", l: "Serving Tanzania since" },
              { v: "Full-time", l: "Retina & cornea specialists" },
              { v: "10+", l: "Insurance partners" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="text-xl font-bold text-[#1a2a6c] sm:text-2xl" style={{ fontFamily: "'Merriweather', serif" }}>
                  {s.v}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-[#6b7280]">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Posters — desktop: slow vertical scroll; mobile: swipeable carousel */}
        {slides.length > 0 && (
          <>
            <div className="hero-fade-y relative hidden h-[36rem] overflow-hidden lg:block" aria-label="Latest from International Eye Hospital">
              {slides.length === 1 ? (
                <div className="flex h-full items-center">
                  <div className="w-full">
                    <Poster slide={slides[0]} priority />
                  </div>
                </div>
              ) : (
                <div className="hero-marquee-y" style={{ "--hero-duration": duration } as React.CSSProperties}>
                  {loop.map((slide, i) => (
                    <div key={`${slide.src}-${i}`} className="pb-5" inert={i >= base.length}>
                      <Poster slide={slide} priority={i === 0} />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:hidden">
              <HeroPosterCarousel slides={slides} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
