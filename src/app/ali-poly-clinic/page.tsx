import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ali Poly Clinic | Hospital & Healthcare in Hafizabad",
  description:
    "Ali Poly Clinic has relocated to Zahoor Orchards, Hafizabad, with expanded surgical, diagnostic and patient-care facilities. Find directions and call reception.",
  alternates: { canonical: "/ali-poly-clinic" },
  openGraph: {
    title: "Ali Poly Clinic | Zahoor Orchards, Hafizabad",
    description:
      "Find Ali Poly Clinic at its new location in Zahoor Orchards, Hafizabad. Explore hospital services and contact reception.",
    url: "/ali-poly-clinic",
    type: "website",
  },
};

const reception = "0306 6664749";
const receptionHref = "tel:+923066664749";
const directionsHref = "https://maps.google.com/?q=32.057880,73.659515";

const hospitalStructuredData = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": "https://zahoororchards.com/ali-poly-clinic#hospital",
  name: "Ali Poly Clinic",
  url: "https://zahoororchards.com/ali-poly-clinic",
  telephone: "+923066664749",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Zahoor Orchards",
    addressLocality: "Hafizabad",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 32.057880,
    longitude: 73.659515,
  },
  hasMap: directionsHref,
  description: "Ali Poly Clinic at Zahoor Orchards, Hafizabad, offers laparoscopic and general surgery, orthopedic surgery, OPD consultations, 24/7 emergency service, digital laboratory, X-ray, physiotherapy, and patient amenities.",
};

const facilities = [
  { title: "Surgery", description: "Laparoscopic gynecological and general surgery, including gallbladder and hernia procedures, and orthopedic surgery." },
  { title: "Outpatient care", description: "OPD consultations, including specialist female doctors. Saturday to Thursday, 10am–4pm. OPD closed Friday." },
  { title: "24/7 emergency service", description: "Emergency service available around the clock, including Fridays." },
  { title: "Diagnostics", description: "Digital laboratory and 500 mA X-ray facilities." },
  { title: "Rehabilitation & nutrition", description: "Physiotherapy and nutritionist-led dietary planning." },
  { title: "Patient amenities", description: "Private rooms, hospital pharmacy, in-house kitchen and patient meals, and lift access." },
];

const doctors = [
  {
    name: "Dr. Muzaffar Ali Sheikh",
    role: "Senior Physician",
    initials: "MS",
    description:
      "An experienced medical professional offering general medical consultation and care.",
  },
  {
    name: "Dr. Mehak Fatma",
    role: "Gynecologist",
    initials: "MF",
    description:
      "Women's health and gynecological consultation.",
  },
  {
    name: "Dr. Khweeza Raja",
    role: "Physiotherapist",
    initials: "KR",
    description:
      "Physiotherapy support, rehabilitation and physical mobility care.",
  },
  {
    name: "Dr. Kamran Faiz Chattha",
    role: "Orthopedic Surgeon",
    initials: "KC",
    description:
      "Consultation for bone, joint and musculoskeletal conditions.",
  },
];

export default function AliPolyClinicPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalStructuredData).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main className="min-h-screen bg-[#080b09] pt-[76px] text-white">
        <section className="relative overflow-hidden border-b border-[#d6b65f]/20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(214,182,95,0.16),transparent_48%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:px-12 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.24em] text-[#d6b65f]">
                Healthcare · Hafizabad
              </p>
              <h1 className="max-w-3xl font-[var(--font-playfair)] text-4xl font-bold leading-tight md:text-6xl">
                Ali <span className="text-[#e5ca83]">Poly Clinic</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
                41 years of healthcare service under the leadership of
                Dr. Muzaffar Ali Sheikh, now at our expanded hospital in
                Zahoor Orchards, Hafizabad.
              </p>
              <p className="mt-5 max-w-2xl leading-7 text-white/55">
                The former clinic building on Farooq-e-Azam Road is closed.
                All services have moved to the new hospital. Expanded facilities
                began on 1 January 2027.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={directionsHref} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-[#e4bd59] px-6 py-4 font-bold text-[#17130a] transition hover:bg-[#f0d27f]">
                  Get Directions
                </a>
                <a href={receptionHref}
                  className="inline-flex items-center justify-center rounded-lg border border-[#d6b65f]/60 px-6 py-4 font-bold text-[#e5ca83] transition hover:bg-[#d6b65f]/10">
                  Call Reception · {reception}
                </a>
              </div>
              <a href="#doctors" className="mt-5 inline-block font-semibold text-[#e5ca83] underline underline-offset-4">
                Meet Our Doctors
              </a>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="rounded-2xl border border-[#d6b65f]/35 bg-[#111813] p-7 shadow-2xl shadow-black/40">
                <div className="flex aspect-[1.2/1] flex-col items-center justify-center rounded-xl border border-[#d6b65f]/25 bg-[radial-gradient(ellipse_at_center,rgba(214,182,95,0.12),transparent_70%)] p-8 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#d6b65f]/50 bg-[#d6b65f]/10 text-4xl text-[#e5ca83]">
                    ✚
                  </div>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#d6b65f]">
                    Ali Poly Clinic
                  </p>
                  <p className="mt-2 font-[var(--font-playfair)] text-2xl font-semibold">
                    Care with confidence
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">
                    Now serving patients at our new hospital in Zahoor Orchards.
                  </p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-lg font-bold text-[#e5ca83]">24/7</p>
                    <p className="mt-1 text-xs text-white/60">Emergency service</p>
                  </div>
                  <div className="rounded-lg bg-white/5 p-4">
                    <p className="text-lg font-bold text-[#e5ca83]">Hafizabad</p>
                    <p className="mt-1 text-xs text-white/60">Clinic location</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about-clinic" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d6b65f]">
              About the clinic
            </p>
            <h2 className="mt-3 font-[var(--font-playfair)] text-3xl font-bold md:text-4xl">
              Expanded hospital facilities
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/70">
              As of 1 January 2027, Ali Poly Clinic offers expanded medical,
              surgical and diagnostic services at its new location.
            </p>
            <p className="mt-5 text-lg leading-8 text-white/70">
              OPD: Saturday to Thursday, 10am–4pm (closed Friday). Emergency care is available 24/7, including Fridays. For appointments and doctor availability, call our reception.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility) => (
              <article key={facility.title} className="rounded-2xl border border-[#d6b65f]/20 bg-[#111813] p-6">
                <h3 className="text-xl font-semibold text-[#e5ca83]">{facility.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{facility.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="doctors" className="border-y border-[#d6b65f]/15 bg-[#0d130f]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:px-12">
            <div className="mb-10 max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d6b65f]">
                Medical team
              </p>
              <h2 className="mt-3 font-[var(--font-playfair)] text-3xl font-bold md:text-4xl">
                Meet our doctors
              </h2>
              <p className="mt-4 leading-7 text-white/60">
                Get to know the medical professionals associated with Ali Poly
                Clinic. Doctor photographs and detailed profiles will be added
                shortly.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((doctor) => (
                <article
                  key={doctor.name}
                  className="overflow-hidden rounded-2xl border border-[#d6b65f]/20 bg-[#111813] transition duration-300 hover:-translate-y-1 hover:border-[#d6b65f]/50"
                >
                  <div className="flex aspect-[4/4.2] items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(214,182,95,0.13),transparent_70%)]">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#d6b65f]/40 bg-[#d6b65f]/10 font-[var(--font-playfair)] text-3xl text-[#e5ca83]">
                      {doctor.initials}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6b65f]">
                      {doctor.role}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold leading-snug">
                      {doctor.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/60">
                      {doctor.description}
                    </p>
                    <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/35">
                      Profile photo coming soon
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20 text-center md:px-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d6b65f]">
            Ali Poly Clinic
          </p>
          <h2 className="mt-3 font-[var(--font-playfair)] text-3xl font-bold md:text-4xl">
            Visit us at our new location
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/65">
            The old clinic building is closed. For appointments, OPD schedules
            and enquiries, contact our hospital reception at Zahoor Orchards.
          </p>
          <p className="mt-6 text-white/80">Zahoor Orchards, Hafizabad</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={directionsHref} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#e4bd59] px-6 py-4 font-bold text-[#17130a] transition hover:bg-[#f0d27f]">
              Get Directions
            </a>
            <a href={receptionHref}
              className="inline-flex items-center justify-center rounded-lg border border-[#d6b65f]/60 px-6 py-4 font-bold text-[#e5ca83] transition hover:bg-[#d6b65f]/10">
              Call Reception · {reception}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
