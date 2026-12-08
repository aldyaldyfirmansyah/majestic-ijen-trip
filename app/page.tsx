import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CarFront, Compass, MessageCircle } from "lucide-react";
import Hero from "@/components/Hero";
import PaketWisata from "@/components/PaketWisata";
import { buildWaUrl } from "@/lib/data";

const services = [
  { href: "/paket-wisata", title: "Paket wisata", text: "Rute sehari sampai perjalanan beberapa malam dengan detail biaya dan jadwal yang jelas.", icon: Compass },
  { href: "/paket-wisata?filter=opentrip", title: "Paket open trip", text: "Gabung perjalanan ke Ijen, Baluran, atau Menjangan sesuai jadwal yang tersedia.", icon: Compass },
  { href: "/sewa-armada", title: "Sewa kendaraan", text: "Pilih mobil atau motor untuk perjalanan keluarga dan kebutuhan mobilitas di Banyuwangi.", icon: CarFront },
];

export default function Home() {
  return (
    <main className="bg-[#f1f3f6] text-[#17202c]">
      <Hero />
      <section className="section-container py-20 lg:py-28" aria-labelledby="services-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-tag">Majestic Ijen Trip</p>
            <h2 id="services-title" className="font-display text-4xl leading-tight text-[#0d1b2a] sm:text-5xl">Pilih bentuk perjalanan yang paling sesuai.</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[#5d6875]">Mulai dari rute yang sudah disiapkan sampai kendaraan untuk menjelajah sendiri. Semua pilihan berangkat dari kebutuhan perjalanan Anda.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden border border-[#dbe1e8] bg-[#dbe1e8] md:grid-cols-3">
          {services.map(({ href, title, text, icon: Icon }, index) => (
            <Link key={href} href={href} className="group bg-white p-7 transition-colors hover:bg-[#0d1b2a] hover:text-white sm:p-9">
              <div className="flex items-start justify-between">
                <span className="font-display text-3xl text-[#3b82f6]">0{index + 1}</span>
                <Icon className="h-5 w-5 text-[#3b82f6]" aria-hidden="true" />
              </div>
              <h3 className="mt-14 font-display text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5d6875] group-hover:text-[#dbeafe]">{text}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Lihat pilihan <ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-[#0d1b2a] py-20 text-white lg:py-28" aria-labelledby="place-title">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="section-tag">Banyuwangi</p>
            <h2 id="place-title" className="font-display text-4xl leading-tight sm:text-6xl">Perjalanan dimulai dari tempat yang ingin Anda datangi.</h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#cbd5e1]">Kawah Ijen, Baluran, De Djawatan, Pulau Merah, dan rute bahari tersedia dalam paket perjalanan maupun pilihan sewa kendaraan.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link href="/paket-wisata" className="btn-blue">Lihat paket wisata</Link><Link href="/galeri" className="btn-outline-blue">Lihat galeri</Link></div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-white/15">
            <Image src="/images/placeholders/landscape-01.svg" alt="Placeholder lanskap perjalanan Majestic Ijen Trip" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            <div className="absolute inset-0 bg-[#0d1b2a]/20" />
          </div>
        </div>
      </section>
      <section className="section-container py-20 lg:py-28" aria-labelledby="featured-title">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="section-tag">Pilihan perjalanan</p><h2 id="featured-title" className="font-display text-4xl text-[#0d1b2a]">Paket yang paling sering dicari.</h2></div><Link href="/paket-wisata" className="text-sm font-bold text-[#2563eb]">Lihat semua paket</Link></div>
        <div className="mt-10"><PaketWisata teaser /></div>
      </section>
      <section className="border-t border-[#dbe1e8] bg-white py-20 lg:py-24"><div className="section-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><p className="section-tag">Siap berangkat?</p><h2 className="font-display text-4xl text-[#0d1b2a]">Bicarakan rencana Anda lewat WhatsApp.</h2></div><a href={buildWaUrl("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")} target="_blank" rel="noopener noreferrer" className="btn-blue"><MessageCircle className="h-4 w-4" />Konsultasi perjalanan</a></div></section>
    </main>
  );
}
