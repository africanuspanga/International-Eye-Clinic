import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsApp from "@/components/WhatsApp";
import PageHero from "@/components/PageHero";
import Link from "next/link";
import DoctorCard from "@/components/site/DoctorCard";
import type { Metadata } from "next";
import { getDoctors } from "@/lib/cms/content";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet our eye care specialists at International Eye Hospital, Dar es Salaam — Dr. Muammer Coskun, Dr. Vangilisasi Msola, Dr. Zayd Mohamed Sangey, Dr. Harley H. Mkini, and Dr. Michael Machimu.",
  alternates: {
    canonical: "https://www.internationaleyehospital.com/doctors",
  },
  openGraph: {
    title: "Our Doctors | International Eye Hospital",
    description: "Meet our eye care specialists at International Eye Hospital, Dar es Salaam.",
    images: [
      {
        url: "/images/hero/slide-1.jpeg",
        width: 1200,
        height: 630,
        alt: "International Eye Hospital - Our Doctors",
      },
    ],
  },
};


export default async function DoctorsPage() {
  const doctors = await getDoctors();
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          label="Our Doctors"
          title="Meet Our"
          highlight="Specialists"
          description="Our medical team brings together experienced ophthalmologists, optometrists, researchers, and eye care professionals dedicated to protecting vision and improving quality of life."
          breadcrumbs={[{ label: "Doctors", href: "/doctors" }]}
          cta={{ label: "Book Appointment", href: "/appointment" }}
        />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center gap-6">
              {doctors.map((doc) => (
                <div key={doc.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                  <DoctorCard doctor={doc} showEducation />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#e62d26]">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Merriweather', serif" }}>
              Book with a Specialist Today
            </h2>
            <p className="text-white/70 mb-7" style={{ fontFamily: "'Poppins', sans-serif" }}>
              Our doctors are ready to help you see better and live better.
            </p>
            <Link href="/appointment"
              className="inline-flex items-center gap-2 bg-[#1a2a6c] hover:bg-[#243688] text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-colors"
              style={{ fontFamily: "'Poppins', sans-serif" }}>
              Request Appointment
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
