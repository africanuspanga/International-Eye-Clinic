import Link from "next/link";
import { Calendar, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 bg-[#1a2a6c] relative overflow-hidden">

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5" style={{ fontFamily: "'Merriweather', serif" }}>
          Your vision deserves<br />expert care
        </h2>
        <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Early diagnosis is the key to preserving your sight. Schedule your comprehensive eye examination with our specialists today.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link href="/appointment"
            className="inline-flex items-center gap-2.5 bg-white text-[#1a2a6c] hover:bg-gray-50 font-bold px-9 py-4 rounded-full text-base transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Calendar size={18} />
            Book Appointment
          </Link>
          <a href="tel:+255725829595"
            className="inline-flex items-center gap-2.5 border-2 border-white/50 hover:border-white text-white font-semibold px-9 py-4 rounded-full text-base transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}>
            <Phone size={18} />
            Call Now
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-white/70 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
          <span>No referral required</span>
          <span className="w-1 h-1 rounded-full bg-white/40" />
          <span>Insurance accepted</span>
          <span className="w-1 h-1 rounded-full bg-white/40" />
          <span>Emergency? Call us now</span>
        </div>
      </div>
    </section>
  );
}
