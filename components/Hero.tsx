"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

const heroImage = {
  src: "/images/placeholders/landscape-01.svg",
  alt: "Placeholder lanskap perjalanan Banyuwangi",
};

export default function Hero({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const directWaUrl = buildWaUrl(d.hero.waDirect);

  return (
    <section id="home" className="relative flex min-h-[520px] items-center overflow-hidden pb-20 pt-28 sm:min-h-[620px] sm:pb-24">
      <div className="absolute inset-0 bg-[#0d1b2a]">
        <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-[#0d1b2a]/80" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {d.hero.title1}
          </h1>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <WaLink href={directWaUrl} location="hero-direct" target="_blank" rel="noopener noreferrer" className="btn-blue text-base">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {d.hero.ctaWhatsapp}
            </WaLink>
            <a href={`${base}/paket-wisata`} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#dbeafe] underline-offset-4 hover:text-white hover:underline">{d.hero.viewPackages}</a>
            <a href={`${base}/sewa-armada`} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#dbeafe] underline-offset-4 hover:text-white hover:underline">{d.hero.rentFleet}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
