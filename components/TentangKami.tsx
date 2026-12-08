import { MapPin, MessageCircle } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

const MAPS_URL = "https://maps.app.goo.gl/cgjaRSSASGvZUwpL8";

export default function TentangKami({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";

  return (
    <main className="bg-[#f5f6f8] text-[#17202c]">
      <section className="bg-[#0d1b2a] py-24 text-white sm:py-32">
        <div className="section-container max-w-5xl">
          <p className="text-sm font-semibold text-[#93c5fd]">{d.tentang.tag}</p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-tight sm:text-7xl">{d.tentang.heading}</h1>
          <p className="mt-7 max-w-2xl text-sm leading-7 text-[#dbeafe] sm:text-base">{d.tentang.subtitle}</p>
        </div>
      </section>

      <section className="section-container grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{d.tentang.badge}</p>
          <h2 className="mt-5 font-display text-4xl leading-tight text-[#0d1b2a] sm:text-5xl">{d.tentang.title1} {d.tentang.title2}</h2>
          <p className="mt-6 text-sm leading-7 text-[#5d6875] sm:text-base">{d.tentang.body}</p>
          <WaLink href={buildWaUrl(d.tentang.waContact)} location="tentang-kami" target="_blank" rel="noopener noreferrer" className="btn-blue mt-8 text-sm">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {d.tentang.cta}
          </WaLink>
        </div>

        <div className="border-l-2 border-[#3b82f6] pl-6 sm:pl-8">
          <div className="space-y-8">
            {d.tentang.values.map((value) => (
              <div key={value.title}>
                <h3 className="font-display text-2xl text-[#0d1b2a]">{value.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5d6875]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{d.tentang.locationTitle}</p>
            <h2 className="mt-5 font-display text-4xl text-[#0d1b2a]">{d.tentang.mapTitle}</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#5d6875]">{d.tentang.locationDesc}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#2563eb] hover:text-[#0d1b2a]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {d.tentang.openMaps}
            </a>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex min-h-64 items-end border border-[#dbe1e8] bg-[#0d1b2a] p-6 text-white transition-colors hover:bg-[#15283a]">
            <span>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">Majestic Ijen Trip</span>
              <span className="mt-2 block font-display text-3xl">{d.tentang.basecamp}</span>
              <span className="mt-2 block text-sm text-[#dbeafe]">{d.tentang.address}</span>
            </span>
          </a>
        </div>
      </section>

      <section className="section-container py-20 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{locale === "en" ? "Plan your route" : "Rencanakan rute"}</p>
          <h2 className="mt-5 font-display text-4xl text-[#0d1b2a] sm:text-5xl">{locale === "en" ? "Start with the places you want to see." : "Mulai dari tempat yang ingin Anda datangi."}</h2>
          <p className="mt-5 text-sm leading-7 text-[#5d6875]">{locale === "en" ? "Tell us your dates and route. We will help you choose a package or car that fits the plan." : "Sampaikan tanggal dan rute Anda. Kami akan membantu memilih paket atau mobil yang sesuai."}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`${base}/paket-wisata`} className="btn-blue">{locale === "en" ? "View tour packages" : "Lihat paket wisata"}</a>
            <a href={`${base}/sewa-armada`} className="btn-outline-blue">{locale === "en" ? "View cars" : "Lihat mobil"}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
