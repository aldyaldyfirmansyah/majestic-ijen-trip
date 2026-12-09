import { MapPin, MessageCircle } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import AtmosphereBackdrop from "./AtmosphereBackdrop";
import WaLink from "./WaLink";

const MAPS_URL = "https://maps.app.goo.gl/cgjaRSSASGvZUwpL8";

export default function TentangKami({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);

  return (
    <div className="bg-[#f5f6f8] text-[#17202c]">
      <section className="relative overflow-hidden atmosphere-navy pt-32 pb-24 text-white sm:pb-32">
        <AtmosphereBackdrop
          photo="/images/paketwisata/merubetiri.jpg"
          tone="navy"
          photoOpacity="medium"
          priority
        />
        <div className="section-container relative z-10 max-w-4xl text-center">
          <p className="text-sm font-semibold tracking-widest text-[#93c5fd] uppercase">{d.tentang.tag}</p>
          <h1 className="mt-6 font-display text-5xl leading-tight text-white sm:text-6xl">{d.tentang.heading}</h1>
          <p className="mt-8 text-lg leading-8 text-[#cbd5e1]">{d.tentang.subtitle}</p>
        </div>
      </section>

      <section className="relative overflow-hidden atmosphere-paper border-t border-[#e5e7eb]">
        <AtmosphereBackdrop />
        <div className="section-container relative z-10 py-24">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-4xl text-[#0d1b2a]">{d.tentang.title1} {d.tentang.title2}</h2>
              <p className="mt-6 text-lg leading-8 text-[#5d6875]">{d.tentang.body}</p>
              <WaLink href={buildWaUrl(d.tentang.waContact)} location="tentang-kami" target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 font-bold text-[#3b82f6] hover:text-[#0d1b2a]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {d.tentang.cta}
              </WaLink>
            </div>
            <div className="space-y-12">
              {d.tentang.values.map((value) => (
                <div key={value.title} className="border-l border-[#dbe1e8] pl-8">
                  <h3 className="font-display text-2xl text-[#0d1b2a]">{value.title}</h3>
                  <p className="mt-3 leading-7 text-[#5d6875]">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden atmosphere-mist py-24">
        <AtmosphereBackdrop tone="mist" />
        <div className="section-container relative z-10 grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-4xl text-[#0d1b2a]">{d.tentang.mapTitle}</h2>
            <p className="mt-6 text-lg leading-8 text-[#5d6875]">{d.tentang.locationDesc}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-bold text-[#3b82f6] hover:text-[#0d1b2a]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {d.tentang.openMaps}
            </a>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="group block bg-white p-8 shadow-sm border border-[#e5e7eb] hover:shadow-md transition-shadow">
            <span className="block text-sm font-semibold tracking-widest text-[#3b82f6] uppercase">Majestic Ijen Trip</span>
            <span className="mt-3 block font-display text-3xl text-[#0d1b2a] group-hover:text-[#3b82f6] transition-colors">{d.tentang.basecamp}</span>
            <span className="mt-3 block leading-7 text-[#5d6875]">{d.tentang.address}</span>
          </a>
        </div>
      </section>
    </div>
  );
}

