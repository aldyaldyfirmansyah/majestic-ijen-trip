"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getPaketWisata, getOpenTrip } from "@/lib/data.en";
import { getDict, type Locale } from "@/lib/i18n";
import AtmosphereBackdrop from "./AtmosphereBackdrop";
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
  return `${base}/paket-wisata/${tour.slug}`;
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
  surface = "default",
}: {
  locale?: Locale;
  only?: "paket" | "opentrip";
  teaser?: boolean;
  surface?: "default" | "page";
}) {
  const d = getDict(locale);
  const isPage = surface === "page";
  const base = locale === "en" ? "/en" : "";
  const tabs = filterTabs(locale);
  const rawTours =
    only === "opentrip"
      ? getOpenTrip(locale)
      : only === "paket"
        ? getPaketWisata(locale)
        : [...getPaketWisata(locale), ...getOpenTrip(locale)];
        
  // Deduplicate tours by id or slug to ensure no duplicates appear
  const allTours = Array.from(
    new Map(rawTours.map((tour) => [tour.id || tour.slug, tour])).values()
  );

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const categoryToFilter: Record<string, string> = {
    "1-hari": "1day",
    "2-hari-1-malam": "2d1n",
    "3-hari-2-malam": "3d2n",
    "open-trip": "opentrip",
  };
  const filterToCategory: Record<string, string> = {
    "1day": "1-hari",
    "2d1n": "2-hari-1-malam",
    "3d2n": "3-hari-2-malam",
    opentrip: "open-trip",
  };
  const category = searchParams.get("kategori") || "";
  const initialFilter = categoryToFilter[category] || "all";
  const [activeFilter, setActiveFilter] = useState(initialFilter);

  useEffect(() => {
    setActiveFilter(categoryToFilter[searchParams.get("kategori") || ""] || "all");
  }, [searchParams]);

  const selectFilter = (filter: string) => {
    setActiveFilter(filter);
    const next = new URLSearchParams(searchParams.toString());
    if (filter === "all") next.delete("kategori");
    else next.set("kategori", filterToCategory[filter]);
    router.replace(`${pathname}${next.toString() ? `?${next.toString()}` : ""}`, { scroll: false });
  };

  const filteredTours = allTours.filter((t) => {
    if (activeFilter === "all") return true;
    return t.categories.includes(activeFilter);
  });

  const shownTours = teaser ? filteredTours.slice(0, 6) : filteredTours;

  const heading = (
    <div className={isPage ? "max-w-3xl" : "max-w-3xl mb-16"}>
      {isPage ? (
        <p className="section-tag section-tag-light">{d.paket.tag}</p>
      ) : (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#3b82f6] bg-blue-50/80 px-3.5 py-1.5 rounded-full mb-4 border border-blue-100">
          {d.paket.tag}
        </span>
      )}
      {isPage ? (
        <h1 className="font-display text-4xl sm:text-5xl text-white tracking-tight mb-4">
          {d.paket.title1} <span className="text-[#93c5fd]">{d.paket.title2}</span>
        </h1>
      ) : (
        <h2 className="font-display text-4xl sm:text-5xl text-[#0d1b2a] tracking-tight mb-4">
          {d.paket.title1} <span className="text-[#3b82f6]">{d.paket.title2}</span>
        </h2>
      )}
      <p className={isPage ? "text-[#cbd5e1] text-sm sm:text-base leading-relaxed" : "text-[#5d6875] text-sm sm:text-base leading-relaxed"}>
        {d.paket.subtitle}
      </p>
    </div>
  );

  return (
    <section
      id="paket-wisata"
      className={
        isPage
          ? "bg-[#f5f6f8] text-[#17202c]"
          : "relative overflow-hidden py-24 sm:py-32 text-[#17202c]"
      }
    >
      {!isPage && <AtmosphereBackdrop />}

      {isPage && (
        <div className="relative overflow-hidden atmosphere-navy pt-32 pb-20 sm:pb-24">
          <AtmosphereBackdrop
            photo="/images/paketwisata/pulaumerah.jpeg"
            tone="navy"
            photoOpacity="medium"
            priority
          />
          <div className="section-container relative z-10">{heading}</div>
        </div>
      )}

      <div className={isPage ? "section-container py-16 sm:py-20" : "section-container relative z-10"}>
        {!isPage && heading}

        {!only && (
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-16 border-b border-slate-200/80 pb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => selectFilter(tab.id)}
                className={`px-6 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 ${
                  activeFilter === tab.id
                    ? "bg-[#0d1b2a] text-white shadow-lg shadow-slate-900/10 scale-105"
                    : "bg-white text-[#5d6875] border border-slate-200 hover:border-[#3b82f6] hover:text-[#3b82f6] shadow-sm"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {shownTours.map((tour) => {
            const waUrl = buildWaUrl(tour.waMessage);
            const isOpenTrip = tour.categories.includes("opentrip");

            return (
              <div
                key={tour.id}
                className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-6 flex flex-col justify-between group shadow-[0_4px_25px_rgba(13,27,42,0.05)] hover:shadow-[0_20px_40px_rgba(59,130,246,0.1)] hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl mb-6 bg-[#0d1b2a]">
                    <CardSlideshow images={tour.images} alt={tour.imageAlt} />
                    <div className="absolute top-3 left-3 z-20 flex flex-wrap gap-2">
                      <span className="bg-[#0d1b2a]/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        {tour.duration}
                      </span>
                      {isOpenTrip && (
                        <span className="bg-[#3b82f6]/95 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          Open Trip
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-display text-xl sm:text-2xl text-[#0d1b2a] leading-snug">
                      <Link
href={`${routePath(tour, locale)}?kategori=${filterToCategory[activeFilter] || ""}`}
                        className="transition-colors hover:text-[#3b82f6]"
                      >
                        {tour.title}
                      </Link>
                    </h3>
                  </div>

                  <p className="text-[#5d6875] text-sm leading-relaxed mb-6 line-clamp-2">
                    {tour.desc}
                  </p>

                  {"routes" in tour && tour.routes && tour.routes.length > 0 && (
                    <div className="border-l-2 border-[#3b82f6] pl-4 py-1 mb-6 text-xs text-[#5d6875]">
                      <span className="font-bold text-[#0d1b2a] block mb-0.5">Rute Perjalanan:</span>
                      {tour.routes.slice(0, 3).map((rt, idx) => (
                        <div key={idx}>{rt.destinasi}</div>
                      ))}
                    </div>
                  )}

                  <ul className="space-y-2 text-xs text-[#5d6875] mb-8">
                    {tour.highlights.slice(0, 3).map((hl, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4 mt-auto">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#94a3b8] block mb-0.5">
                      START FROM
                    </span>
                    <div className="font-display text-xl sm:text-2xl font-bold text-[#0d1b2a]">
                      {tour.hargaDisplay}
                      <span className="text-[11px] font-sans text-[#5d6875] font-normal ml-1">{tour.unit}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`${routePath(tour, locale)}?kategori=${filterToCategory[activeFilter] || ""}`}
                      className="hidden sm:inline-flex px-4 py-2.5 text-xs font-bold text-[#0d1b2a] bg-slate-50 border border-slate-200 rounded-xl hover:bg-[#0d1b2a] hover:text-white hover:border-[#0d1b2a] transition-all"
                    >
                      Detail
                    </Link>
                    <WaLink
                      href={waUrl}
                      location="paket-card"
                      label={tour.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-blue text-xs px-4 py-2.5 rounded-xl justify-center shadow-md shadow-blue-500/10"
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
          <div className="text-center mt-16">
            <Link
              href={`${base}/paket-wisata`}
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-bold text-white bg-[#0d1b2a] rounded-xl hover:bg-[#3b82f6] shadow-xl shadow-slate-900/10 transition-all duration-300 transform hover:-translate-y-0.5"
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

