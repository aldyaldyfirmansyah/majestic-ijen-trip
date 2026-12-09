"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MessageCircle, Pause, Play } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

const heroImages = [
  "/kawahijen.jpg",
  "/images/paketwisata/pulaumerah.jpeg",
  "/images/paketwisata/bromo.jpg",
  "/images/paketwisata/watudodol.jpg",
  "/images/paketwisata/merubetiri.jpg",
  "/images/paketwisata/sukamade.jpg",
];

export default function Hero({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const directWaUrl = buildWaUrl(d.hero.waDirect);
  const initialIndex = locale === "en" ? 1 : 0;
  const [activeImage, setActiveImage] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveImage((index) => (index + 1) % heroImages.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <section id="home" className="relative flex min-h-[520px] items-center overflow-hidden pb-20 pt-28 sm:min-h-[620px] sm:pb-24">
      <div aria-hidden="true" className="absolute inset-0 bg-[#0d1b2a]">
        {heroImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={index === initialIndex}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ease-out ${
              index === activeImage ? "opacity-60" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/70 to-[#0d1b2a]/30" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold tracking-widest text-[#3b82f6] uppercase sm:text-sm">
            {d.hero.title1}
          </p>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl whitespace-pre-line">
            {d.hero.title2}
          </h1>
          <p className="mt-5 max-w-xl text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            Unforgettable journeys, breathtaking destinations, and trusted local guides.
          </p>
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
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={
            locale === "en"
              ? paused
                ? "Play hero slideshow"
                : "Pause hero slideshow"
              : paused
                ? "Putar slideshow hero"
                : "Jeda slideshow hero"
          }
          title={
            locale === "en"
              ? paused
                ? "Play slideshow"
                : "Pause slideshow"
              : paused
                ? "Putar slideshow"
                : "Jeda slideshow"
          }
          className="absolute bottom-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0d1b2a]/55 text-white/85 transition-colors hover:bg-[#0d1b2a]/80 hover:text-white"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
