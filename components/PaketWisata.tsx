"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getPaketWisata, getOpenTrip } from "@/lib/data.en";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

const filterTabs = (locale: Locale) => {
  const d = getDict(locale);
  return [
    { id: "all", label: d.paket.filterAll },
    { id: "1day", label: d.paket.filter1day },
    { id: "2d1n", label: d.paket.filter2d1n },
    { id: "3d2n", label: d.paket.filter3d2n },
    { id: "opentrip", label: d.paket.filterOpen },
  ];
};

function routePath(tour: { slug: string; categories: string[] }, locale: Locale) {
  const base = locale === "en" ? "/en" : "";
  return tour.categories.includes("opentrip")
    ? `${base}/open-trip/${tour.slug}`
    : `${base}/paket-wisata/${tour.slug}`;
}

function CardSlideshow({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length, paused]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 50vw, 40vw"
          className={`object-cover brightness-[0.9] contrast-[1.05] transition-all duration-700 ease-out group-hover:scale-105 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Foto sebelumnya"
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#07090d]/70 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue hover:text-[#07090d] transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Foto berikutnya"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#07090d]/70 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue hover:text-[#07090d] transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 right-4 z-20 flex items-center gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Lihat foto ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-5 bg-blue"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function PaketWisata({
  locale = "id",
  only,
  teaser = false,
}: {
  locale?: Locale;
  only?: "paket" | "opentrip";
  teaser?: boolean;
}) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const tabs = filterTabs(locale);
  const allTours =
    only === "opentrip"
      ? getOpenTrip(locale)
      : only === "paket"
        ? getPaketWisata(locale)
        : [...getPaketWisata(locale), ...getOpenTrip(locale)];
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredTours = allTours.filter((t) => {
    if (activeFilter === "all") return true;
    return t.categories.includes(activeFilter);
  });

  const shownTours = teaser ? filteredTours.slice(0, 6) : filteredTours;

  return (
    <section id="paket-wisata" className="py-24 bg-[#f5f6f8] text-[#17202c] relative">
      <div className="section-container">
        <div className="max-w-3xl mb-14">
          <p className="section-tag">{d.paket.tag}</p>
          <h2 className="font-display text-4xl sm:text-5xl text-[#0d1b2a] tracking-tight mb-4">
            {d.paket.title1} <span className="text-[#3b82f6]">{d.paket.title2}</span>
          </h2>
          <p className="text-[#5d6875] text-sm sm:text-base leading-relaxed">
            {d.paket.subtitle}
          </p>
        </div>

        {!only && (
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-12 border-b border-[#dbe1e8] pb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 border ${
                  activeFilter === tab.id
                    ? "bg-[#0d1b2a] text-white border-[#0d1b2a]"
                    : "bg-white text-[#5d6875] border-[#dbe1e8] hover:border-[#3b82f6]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 sm:gap-8 items-stretch">
          {shownTours.map((tour) => {
            const waUrl = buildWaUrl(tour.waMessage);
            const isOpenTrip = tour.categories.includes("opentrip");
            const minPax = "minPax" in tour ? tour.minPax : null;

            return (
              <div
                key={tour.id}
                className="bg-white border border-[#dbe1e8] p-3 sm:p-8 flex flex-col justify-between group transition-all duration-200 hover:border-[#3b82f6]"
              >
                <div>
                  <div className="relative h-32 w-full overflow-hidden mb-3 sm:h-64 sm:mb-6 bg-[#0d1b2a]">
                    <CardSlideshow images={tour.images} alt={tour.imageAlt} />
                    <div className="absolute top-2 left-2 z-10 flex flex-wrap gap-1.5 sm:top-3 sm:left-3 sm:gap-2">
                      <span className="bg-[#0d1b2a] text-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider sm:px-3 sm:text-[11px]">
                        {tour.duration}
                      </span>
                      {isOpenTrip && (
                        <span className="hidden sm:inline-flex bg-[#3b82f6] text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                          Open Trip
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-2 sm:mb-3">
                    <h3 className="font-display text-base sm:text-2xl text-[#0d1b2a] leading-snug">
                      <Link
                        href={routePath(tour, locale)}
                        className="transition-colors hover:text-[#3b82f6]"
                      >
                        {tour.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="hidden sm:block text-[#5d6875] text-sm leading-relaxed mb-6">
                    {tour.desc}
                  </p>

                  {"routes" in tour && tour.routes && tour.routes.length > 0 && (
                    <div className="hidden sm:block border-l-2 border-[#3b82f6] pl-4 py-1 mb-6 text-xs text-[#5d6875]">
                      <span className="font-bold text-[#0d1b2a] block mb-0.5">Rute Perjalanan:</span>
                      {tour.routes.map((rt, idx) => (
                        <div key={idx}>{rt.destinasi}</div>
                      ))}
                    </div>
                  )}

                  <ul className="hidden sm:block space-y-2 text-xs text-[#5d6875] mb-8">
                    {tour.highlights.slice(0, 3).map((hl, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 sm:pt-6 border-t border-[#dbe1e8] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5d6875] block">
                      Harga Paket
                    </span>
                    <div className="font-display text-lg sm:text-2xl font-bold text-[#0d1b2a]">
                      {tour.hargaDisplay}
                      <span className="text-[10px] sm:text-xs font-sans text-[#5d6875] font-normal ml-1">{tour.unit}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    <Link
                      href={routePath(tour, locale)}
                      className="hidden sm:inline-flex px-4 py-2.5 text-xs font-bold text-[#0d1b2a] border border-[#dbe1e8] hover:border-[#0d1b2a] transition-all"
                    >
                      Detail
                    </Link>
                    <WaLink
                      href={waUrl}
                      location="paket-card"
                      label={tour.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-blue w-full sm:w-auto text-xs px-3 sm:px-4 py-2.5 justify-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Pesan
                    </WaLink>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {teaser && (
          <div className="text-center mt-12">
            <Link
              href={`${base}/paket-wisata`}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white bg-[#0d1b2a] hover:bg-[#3b82f6] transition-colors"
            >
              {locale === "en" ? "View all packages" : "Lihat semua paket wisata"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
