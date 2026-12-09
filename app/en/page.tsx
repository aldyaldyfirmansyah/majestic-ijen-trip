import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import PaketWisata from "@/components/PaketWisata";
import SewaArmada from "@/components/SewaArmada";
import Galeri from "@/components/Galeri";
import AtmosphereBackdrop from "@/components/AtmosphereBackdrop";
import { SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Banyuwangi Tour Packages and Car Rental",
  description: "Majestic Ijen Trip tour packages and car rental for routes around Banyuwangi.",
  alternates: { canonical: `${SITE_URL}/en`, languages: { id: SITE_URL, en: `${SITE_URL}/en`, "x-default": SITE_URL } },
};

export default function HomeEn() {
  return (
    <main className="bg-[#f5f6f8] text-[#17202c]">
      <Hero locale="en" />
      <section className="relative overflow-hidden atmosphere-mist">
        <AtmosphereBackdrop tone="mist" />
        <div className="section-container relative z-10 grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:py-28">
          <div>
            <p className="section-tag">Majestic Ijen Trip</p>
            <h2 className="font-display text-4xl leading-tight text-[#0d1b2a] sm:text-5xl">Choose the route that fits your trip.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#5d6875]">Join a planned route or choose a car for your own schedule around Banyuwangi.</p>
        </div>
      </section>
      <section className="relative overflow-hidden atmosphere-navy py-20 text-white lg:py-28">
        <AtmosphereBackdrop
          photo="/images/paketwisata/merubetiri.jpg"
          tone="navy"
          photoOpacity="low"
        />
        <div className="section-container relative z-10">
          <p className="section-tag section-tag-light">Banyuwangi</p>
          <h2 className="max-w-4xl font-display text-4xl leading-tight sm:text-6xl">Plan the places you want to see.</h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#cbd5e1]">Kawah Ijen, Baluran, De Djawatan, Pulau Merah, and coastal routes are available through packages and car rental.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/en/paket-wisata" className="btn-blue">View packages</Link><Link href="/en/galeri" className="btn-outline-blue">View documentation</Link></div>
        </div>
      </section>
      <section className="section-container py-20 lg:py-28"><PaketWisata locale="en" teaser /></section>
      <SewaArmada locale="en" teaser />
      <Galeri locale="en" />
    </main>
  );
}
