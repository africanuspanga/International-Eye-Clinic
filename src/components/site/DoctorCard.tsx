import Image from "next/image";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import type { DoctorProfile } from "@/lib/cms/content";

/** One doctor card, used on the home page and /doctors. The whole card opens the profile. */
export default function DoctorCard({ doctor, showEducation = false }: { doctor: DoctorProfile; showEducation?: boolean }) {
  const bio = doctor.shortBio || doctor.bio;
  const tags = doctor.specialties.slice(0, 3);
  const more = doctor.specialties.length - tags.length;

  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      aria-label={`${doctor.name}, ${doctor.title}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm shadow-black/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#e62d26]/20 hover:shadow-xl hover:shadow-black/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e62d26]"
    >
      <div className="relative aspect-[4/3.6] overflow-hidden bg-[#f5f6fa]">
        {doctor.image && (
          <Image
            src={doctor.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${doctor.imagePosition === "center" ? "object-center" : "object-top"}`}
          />
        )}
        {doctor.experience && (
          <div className="absolute right-4 top-4 rounded-xl bg-white/95 px-3 py-1.5 text-center shadow-sm backdrop-blur">
            <div className="text-base font-bold leading-none text-[#1a2a6c]" style={{ fontFamily: "'Merriweather', serif" }}>
              {doctor.experience}
            </div>
            <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#6b7280]">Yrs exp</div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#e62d26]" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {doctor.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#e62d26]">{doctor.title}</p>
        {bio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#6b7280]">{bio}</p>}

        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {tags.map((t) => (
              <span key={t} className="rounded-full bg-[#f5f6fa] px-2.5 py-1 text-xs font-medium text-[#3d4561]">
                {t}
              </span>
            ))}
            {more > 0 && <span className="rounded-full bg-[#f5f6fa] px-2.5 py-1 text-xs font-medium text-[#6b7280]">+{more}</span>}
          </div>
        )}

        {showEducation && doctor.education && (
          <p className={`flex items-start gap-2 border-t border-gray-100 pt-4 text-xs leading-relaxed text-[#6b7280] ${tags.length ? "mt-5" : "mt-auto"}`}>
            <GraduationCap size={14} className="mt-0.5 shrink-0 text-[#e62d26]" aria-hidden="true" />
            {doctor.education}
          </p>
        )}
      </div>
    </Link>
  );
}
