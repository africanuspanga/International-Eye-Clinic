import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DoctorCard from "@/components/site/DoctorCard";
import { getDoctors } from "@/lib/cms/content";


export default async function Doctors() {
  const doctors = await getDoctors();
  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="section-label">Our specialists</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#111827] leading-tight" style={{ fontFamily: "'Merriweather', serif" }}>
              Meet Our Eye Care<br />
              <span className="text-[#e62d26]">Specialists</span>
            </h2>
          </div>
          <p className="text-[#6b7280] text-sm leading-relaxed max-w-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Expert ophthalmology and optometry care in Dar es Salaam. Our team is dedicated to protecting vision and improving quality of life.
          </p>
        </div>

        {/* Cards — the whole card opens the profile */}
        <div className="mb-12 flex flex-wrap justify-center gap-6">
          {doctors.map((doc) => (
            <div key={doc.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <DoctorCard doctor={doc} />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/doctors"
            className="inline-flex items-center gap-2 border-2 border-[#e62d26] text-[#e62d26] hover:bg-[#e62d26] hover:text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors"
            style={{ fontFamily: "'Poppins', sans-serif" }}>
            View All Doctors <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
