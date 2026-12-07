import { Shield, Sparkles, MapPin, Star, CheckCircle2 } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

const MAPS_URL = "https://maps.app.goo.gl/C1eoJE9TzJYoHJVU6";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3948.642993687454!2d114.3585051!3d-8.2386073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd15baac5198c1b%3A0xc1c002d38d0f4721!2sIndoTrans%20Wisata%20(Open%20Trip%20%26%20Private%20Trip%20Banyuwangi)!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid";

export default function TentangKami({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const waContactUrl = buildWaUrl(d.tentang.waContact);

  return (
    <section id="tentang-kami" className="py-20 bg-[#0a0d14] relative overflow-hidden">
      {/* Decorative Orb */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="section-tag">
            <Sparkles className="w-4 h-4 text-blue" />
            {d.tentang.tag}
          </div>
          <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-white mb-4">
            {d.tentang.title1}{" "}
            <span className="text-blue-gradient">{d.tentang.title2}</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{d.tentang.subtitle}</p>
        </div>

        {/* Story & Values Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue/15 text-blue border border-blue/30">
              <Shield className="w-3.5 h-3.5" />
              {d.tentang.badge}
            </div>

            <h3 className="font-outfit text-xl sm:text-2xl font-bold text-white">
              {d.tentang.heading}
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{d.tentang.body}</p>

            <div className="space-y-3 pt-2">
              {d.tentang.values.map((v, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{v.title}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <WaLink href={waContactUrl} location="tentang-kami" target="_blank" rel="noopener noreferrer" className="btn-blue text-xs sm:text-sm">
                {d.tentang.cta}
              </WaLink>
            </div>
          </div>

          {/* Stats Highlight Card */}
          <div className="card-dark p-6 sm:p-8 bg-gradient-to-br from-[#131720] to-[#0f1218] border-blue/30 shadow-blue">
            <h4 className="font-outfit text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue" />
              {d.tentang.statsTitle}
            </h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#07090d]/80 border border-[#1a1f2e]">
                <div className="font-outfit text-2xl sm:text-3xl font-extrabold text-blue">18+</div>
                <div className="text-xs text-gray-400 mt-1">{d.tentang.statFleet}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#07090d]/80 border border-[#1a1f2e]">
                <div className="font-outfit text-2xl sm:text-3xl font-extrabold text-blue">24 Jam</div>
                <div className="text-xs text-gray-400 mt-1">{d.tentang.statPickup}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#07090d]/80 border border-[#1a1f2e]">
                <div className="font-outfit text-2xl sm:text-3xl font-extrabold text-blue">100%</div>
                <div className="text-xs text-gray-400 mt-1">{d.tentang.statTransparent}</div>
              </div>

              <div className="p-4 rounded-xl bg-[#07090d]/80 border border-[#1a1f2e]">
                <div className="font-outfit text-2xl sm:text-3xl font-extrabold text-blue">Guide</div>
                <div className="text-xs text-gray-400 mt-1">{d.tentang.statGuide}</div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-blue/5 border border-blue/20 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue/15 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-blue" />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-white">{d.tentang.basecamp}</div>
                <div className="text-gray-400">{d.tentang.address}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Placeholders Row: Google Maps + Google Review */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Google Maps Placeholder */}
          <div className="card-dark p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue" />
                  <h3 className="font-outfit text-base sm:text-lg font-bold text-white">
                    {d.tentang.locationTitle}
                  </h3>
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {d.tentang.verification}
                </a>
              </div>

              <p className="text-xs text-gray-400 mb-4">{d.tentang.locationDesc}</p>
            </div>

            {/* Map Frame with Overlay */}
            <div className="relative rounded-xl overflow-hidden border border-[#1a1f2e] h-64 bg-[#0a0d14]">
              <iframe
                title={d.tentang.mapTitle}
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(70%) contrast(1.1) brightness(0.8)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold text-[#07090d] bg-blue-gradient shadow-blue hover:brightness-110 transition-all"
              >
                <MapPin className="w-3.5 h-3.5" />
                {d.tentang.openMaps}
              </a>
            </div>
          </div>

          {/* Google Reviews , awaiting verification */}
          <div className="card-dark p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-blue" />
                  <h3 className="font-outfit text-base sm:text-lg font-bold text-white">
                    {d.tentang.reviewsTitle}
                  </h3>
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {d.tentang.waiting}
                </a>
              </div>

              <p className="text-xs text-gray-400 mb-4">{d.tentang.reviewsDesc}</p>
            </div>

            <div className="rounded-xl bg-[#0a0d14] border border-[#1a1f2e] p-5 text-center">
              <div className="w-12 h-12 rounded-full bg-blue/15 border border-blue/30 flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-blue" />
              </div>
              <div className="text-sm font-semibold text-white mb-1">{d.tentang.reviewsSoon}</div>
              <div className="text-[11px] text-gray-400 leading-relaxed mb-4">{d.tentang.reviewsSoonDesc}</div>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-blue flex-1 justify-center text-xs py-2.5"
                >
                  {d.tentang.viewReviews}
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-xl text-xs font-semibold text-gray-200 bg-[#131720] border border-[#1a1f2e] hover:border-blue hover:text-blue transition-all"
                >
                  {d.tentang.writeReview}
                </a>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#1a1f2e] text-center text-[11px] text-gray-500">
              {d.tentang.thanks}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
