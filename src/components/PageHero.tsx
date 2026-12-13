import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  breadcrumbs?: { label: string; href: string }[];
  image?: string;
  cta?: { label: string; href: string };
}

export default function PageHero({
  label,
  title,
  highlight,
  description,
  breadcrumbs,
  cta,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#e62d26] py-20 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <nav className="flex items-center gap-1.5 text-white/50 text-xs mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            {breadcrumbs.map((b) => (
              <span key={b.label} className="flex items-center gap-1.5">
                <ChevronRight size={12} />
                <Link href={b.href} className="hover:text-white transition-colors">{b.label}</Link>
              </span>
            ))}
          </nav>
        )}

        <div className="section-label" style={{ color: "rgba(255,255,255,0.85)" }}>
          {label}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mt-3 mb-4 max-w-3xl" style={{ fontFamily: "'Merriweather', serif" }}>
          {title}
          {highlight && <span className="text-[#1a2a6c]"> {highlight}</span>}
        </h1>
        {description && (
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mb-6" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {description}
          </p>
        )}
        {cta && (
          <Link href={cta.href}
            className="inline-flex items-center gap-2 bg-[#1a2a6c] hover:bg-[#243688] text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}>
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
