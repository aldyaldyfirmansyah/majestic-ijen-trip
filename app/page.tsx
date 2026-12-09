import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Compass, Users, Car } from "lucide-react";
import Hero from "@/components/Hero";
import PaketWisata from "@/components/PaketWisata";
import AtmosphereBackdrop from "@/components/AtmosphereBackdrop";
import { buildWaUrl } from "@/lib/data";

const services = [
  { href: "/paket-wisata", title: "Paket Wisata", text: "Rute terencana dari 1 hari hingga beberapa malam dengan detail biaya yang transparan.", icon: Compass, num: "01" },
  { href: "/paket-wisata?filter=opentrip", title: "Open Trip", text: "Jelajahi Banyuwangi bersama traveler lain, hemat dan penuh keseruan.", icon: Users, num: "02" },
  { href: "/sewa-armada", title: "Sewa Kendaraan", text: "Pilihan armada aman dan nyaman untuk menjelajah Banyuwangi secara mandiri.", icon: Car, num: "03" },
];

export default function Home() {
  return (
    <main className="bg-[#f5f6f8] text-[#17202c]">
      <Hero />
      
      {/* Layanan Kami */}
      <section className="relative overflow-hidden atmosphere-paper py-24 sm:py-32">
        <AtmosphereBackdrop />
        <div className="section-container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-blue-50/80 px-3.5 py-1.5 rounded-full mb-4 border border-blue-100">
                Layanan Kami
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-[#0d1b2a] tracking-tight">
                Pilihan perjalanan sesuai kebutuhan Anda.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5d6875] max-w-sm">
              Nikmati pengalaman menjelajah keindahan Banyuwangi dengan pilihan layanan eksklusif yang dirancang khusus untuk kenyamanan Anda.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map(({ href, title, text, icon: Icon, num }) => (
              <Link 
                key={href} 
                href={href} 
                className="group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-[0_4px_20px_rgba(13,27,42,0.04)] hover:shadow-[0_20px_40px_rgba(59,130,246,0.1)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full pointer-events-none group-hover:scale-125 transition-transform duration-500" />
                
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#3b82f6] group-hover:bg-[#3b82f6] group-hover:text-white transition-all duration-300 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-display text-2xl font-bold text-slate-200 group-hover:text-blue-200 transition-colors">
                      {num}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-[#0d1b2a] group-hover:text-[#3b82f6] transition-colors mb-3">
                    {title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#5d6875]">
                    {text}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-bold text-sm text-[#3b82f6]">
                    Lihat detail
                  </span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#3b82f6] group-hover:bg-[#3b82f6] group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Destinasi */}
      <section className="relative overflow-hidden atmosphere-mist py-24 sm:py-32 border-y border-slate-200/70">
        <AtmosphereBackdrop tone="mist" />
        <div className="section-container relative z-10 grid gap-16 lg:grid-cols-2 lg:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-blue-50/80 px-3.5 py-1.5 rounded-full mb-4 border border-blue-100">
              Destinasi
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#0d1b2a] tracking-tight">
              Jelajahi ikon Banyuwangi.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[#5d6875]">
              Mulai dari Ijen, Baluran, hingga pesona bahari, semua tersaji dalam layanan kami.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/paket-wisata" className="inline-flex items-center justify-center px-8 py-3.5 font-bold text-white bg-[#0d1b2a] rounded-xl hover:bg-[#3b82f6] shadow-lg shadow-slate-900/10 transition-all duration-300">
                Lihat paket
              </Link>
              <Link href="/galeri" className="inline-flex items-center justify-center px-8 py-3.5 font-bold text-[#0d1b2a] bg-white border border-slate-200 rounded-xl hover:bg-slate-50 shadow-sm transition-all duration-300">
                Dokumentasi
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl border border-slate-200/60 group">
            <Image src="/images/paketwisata/mustika.jpg" alt="Pantai Mustika Banyuwangi" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b2a]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Rekomendasi */}
      <section className="section-container py-24 sm:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-blue-50/80 px-3.5 py-1.5 rounded-full mb-4 border border-blue-100">
              Rekomendasi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-[#0d1b2a]">
              Paket yang paling diminati.
            </h2>
          </div>
          <Link href="/paket-wisata" className="inline-flex items-center gap-2 font-bold text-[#3b82f6] hover:text-[#0d1b2a] group transition-colors">
            Lihat semua <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <PaketWisata teaser />
      </section>

      {/* Bantuan / WhatsApp CTA */}
      <section className="relative overflow-hidden atmosphere-navy py-24 sm:py-32 text-white">
        <AtmosphereBackdrop
          photo="/images/paketwisata/watudodol.jpg"
          tone="navy"
          photoOpacity="low"
        />
        
        <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#93c5fd] bg-blue-950/80 px-3.5 py-1.5 rounded-full mb-6 border border-blue-800/50">
            Konsultasi 24 Jam
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-tight">
            Butuh bantuan perencanaan?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-300 max-w-xl mx-auto font-light">
            Konsultasikan rencana perjalanan Anda bersama tim kami secara langsung via WhatsApp.
          </p>
          <a 
            href={buildWaUrl("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="mt-10 inline-flex items-center gap-3 bg-[#3b82f6] text-white px-9 py-4 font-bold rounded-xl hover:bg-white hover:text-[#0d1b2a] shadow-xl shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-1"
          >
            <MessageCircle className="h-5 w-5" /> Hubungi WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
