import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Hero from "@/components/Hero";
import PaketWisata from "@/components/PaketWisata";
import { buildWaUrl } from "@/lib/data";

const services = [
  { href: "/paket-wisata", title: "Paket Wisata", text: "Rute terencana dari 1 hari hingga beberapa malam dengan detail biaya yang transparan." },
  { href: "/paket-wisata?filter=opentrip", title: "Open Trip", text: "Jelajahi Banyuwangi bersama traveler lain, hemat dan penuh keseruan." },
  { href: "/sewa-armada", title: "Sewa Kendaraan", text: "Pilihan armada aman dan nyaman untuk menjelajah Banyuwangi secara mandiri." },
];

export default function Home() {
  return (
    <main className="bg-white text-[#17202c]">
      <Hero />
      
      <section className="section-container py-24 sm:py-32">
        <div className="max-w-3xl mb-20">
          <p className="text-sm font-semibold tracking-widest text-[#3b82f6] uppercase">Layanan Kami</p>
          <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[#0d1b2a]">Pilihan perjalanan sesuai kebutuhan Anda.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map(({ href, title, text }) => (
            <Link key={href} href={href} className="group block border-t border-[#e5e7eb] pt-8 hover:border-[#3b82f6] transition-colors">
              <h3 className="font-display text-2xl text-[#0d1b2a]">{title}</h3>
              <p className="mt-4 leading-7 text-[#5d6875]">{text}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#3b82f6]">
                Lihat detail <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24 sm:py-32">
        <div className="section-container grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#3b82f6] uppercase">Destinasi</p>
            <h2 className="mt-6 font-display text-4xl sm:text-5xl text-[#0d1b2a]">Jelajahi ikon Banyuwangi.</h2>
            <p className="mt-6 text-lg leading-8 text-[#5d6875]">Mulai dari Ijen, Baluran, hingga pesona bahari, semua tersaji dalam layanan kami.</p>
            <div className="mt-10 flex gap-4">
              <Link href="/paket-wisata" className="bg-[#0d1b2a] text-white px-8 py-3 hover:bg-[#3b82f6] transition-colors">Lihat paket</Link>
              <Link href="/galeri" className="border border-[#e5e7eb] px-8 py-3 hover:bg-white transition-colors">Galeri</Link>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image src="/images/placeholders/landscape-01.svg" alt="Banyuwangi" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section-container py-24 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#3b82f6] uppercase">Rekomendasi</p>
            <h2 className="mt-6 font-display text-4xl text-[#0d1b2a]">Paket yang paling diminati.</h2>
          </div>
          <Link href="/paket-wisata" className="font-bold text-[#3b82f6] hover:text-[#0d1b2a]">Lihat semua</Link>
        </div>
        <PaketWisata teaser />
      </section>

      <section className="border-t border-[#f1f3f6] py-24 sm:py-32">
        <div className="section-container text-center max-w-2xl">
          <h2 className="font-display text-4xl text-[#0d1b2a]">Butuh bantuan perencanaan?</h2>
          <p className="mt-6 leading-8 text-[#5d6875]">Konsultasikan rencana perjalanan Anda bersama tim kami secara langsung via WhatsApp.</p>
          <a href={buildWaUrl("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 bg-[#3b82f6] text-white px-8 py-4 font-bold hover:bg-[#0d1b2a] transition-colors">
            <MessageCircle className="h-5 w-5" /> Hubungi WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
