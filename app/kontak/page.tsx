import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import FAQ from "@/components/FAQ";
import { SITE_URL, buildWaUrl } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontak dan Pertanyaan",
  description: "Hubungi Majestic Ijen Trip untuk konsultasi perjalanan, sewa kendaraan, dan pertanyaan booking.",
  alternates: { canonical: `${SITE_URL}/kontak` },
};

export default function ContactPage() {
  return (
    <main className="bg-[#f5f6f8] pt-16 text-[#17202c]">
      <section className="bg-[#0d1b2a] py-24 text-white">
        <div className="section-container max-w-4xl">
          <p className="section-tag">Kontak</p>
          <h1 className="font-display text-5xl leading-tight sm:text-7xl">Rencanakan perjalanan dengan informasi yang jelas.</h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#cbd5e1]">Sampaikan tanggal, jumlah peserta, dan tujuan Anda. Tim Majestic Ijen Trip akan membantu mengecek pilihan yang tersedia.</p>
        </div>
      </section>
      <section className="section-container grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
        <div>
          <p className="section-tag">Hubungi kami</p>
          <h2 className="font-display text-4xl text-[#0d1b2a]">Saluran komunikasi Majestic Ijen Trip.</h2>
          <div className="mt-8 divide-y divide-[#dbe1e8] border-y border-[#dbe1e8]">
            <a href={buildWaUrl("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-center gap-4 py-4 text-sm font-semibold hover:text-[#2563eb]"><MessageCircle className="h-5 w-5 text-[#3b82f6]" />+62 851 4379 9798</a>
            <a href="mailto:majesticijentrip@gmail.com" className="flex min-h-16 items-center gap-4 py-4 text-sm font-semibold hover:text-[#2563eb]"><Mail className="h-5 w-5 text-[#3b82f6]" />majesticijentrip@gmail.com</a>
            <a href="https://maps.app.goo.gl/cgjaRSSASGvZUwpL8" target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-center gap-4 py-4 text-sm font-semibold hover:text-[#2563eb]"><MapPin className="h-5 w-5 text-[#3b82f6]" />Lihat lokasi operasional di Google Maps</a>
            <div className="flex min-h-16 items-center gap-4 py-4 text-sm font-semibold"><Clock className="h-5 w-5 text-[#3b82f6]" />08.00 sampai 22.00</div>
          </div>
          <Link href="/tentang-kami" className="mt-7 inline-block text-sm font-bold text-[#2563eb]">Lihat profil layanan</Link>
        </div>
        <FAQ />
      </section>
    </main>
  );
}
