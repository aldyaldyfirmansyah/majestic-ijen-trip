import { MessageCircle, Sparkles } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

export default function CTABanner({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const waUrl = buildWaUrl(d.cta.wa);

  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0d14] to-[#07090d] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-blue/10 border border-blue/30 text-blue mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          {d.cta.badge}
        </div>

        <h2 className="font-outfit text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
          {d.cta.title1} <br />
          <span className="text-blue-gradient">{d.cta.title2}</span>
        </h2>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl mx-auto font-light">
          {d.cta.subtitle}
        </p>

        <WaLink
          href={waUrl}
          location="cta-banner"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-blue text-sm sm:text-base px-8 py-4 text-[#07090d] font-bold shadow-blue-lg animate-pulse-blue inline-flex items-center gap-3"
        >
          <MessageCircle className="w-5 h-5" />
          {d.cta.button}
        </WaLink>

        <div className="mt-6 text-xs text-gray-500">{d.cta.note}</div>
      </div>
    </section>
  );
}
