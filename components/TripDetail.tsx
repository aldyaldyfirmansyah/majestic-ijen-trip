"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { paketWisata, openTrip, buildWaUrl, tourPriceTables, type TourPriceTable } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import TripFAQ from "./TripFAQ";
import WaLink from "./WaLink";

type Tour = (typeof paketWisata)[number] | (typeof openTrip)[number];

type PriceEntry = { pax: string; price: string };

const formatCurrency = (amount: number) => `Rp ${amount.toLocaleString("id-ID")}`;

function PriceBreakdown({ note }: { note: string }) {
  const entries = [...note.matchAll(/(\d+ pax)\s+(Rp\s?[\d.]+)/gi)].map((match) => ({
    pax: match[1],
    price: match[2],
  }));
  const sections = note.split(/(?=Harga |Paket |Additional|Transport |Vehicle:|Kendaraan:|Rute )/i).filter(Boolean);

  if (!entries.length) {
    return <p className="mt-5 border-t border-[#dbe1e8] pt-4 text-sm leading-6 text-[#5d6875]">{note}</p>;
  }

  const firstSection = sections[0] ?? "";
  const title = firstSection.match(/^(Harga[^:]*|Paket [^:]*|Transport [^:]*|Vehicle|Kendaraan)[ :]*/i)?.[1];
  const firstEntries = [...firstSection.matchAll(/(\d+ pax)\s+(Rp\s?[\d.]+)/gi)].map((match) => ({ pax: match[1], price: match[2] }));
  const remainingSections = sections.slice(firstEntries.length ? 1 : 0);

  return (
    <div className="mt-6 border-t border-[#dbe1e8] pt-5">
      {title && <h2 className="mb-4 font-display text-2xl text-[#0d1b2a]">{title}</h2>}
      {firstEntries.length > 0 && <PriceTable entries={firstEntries} />}
      <div className="mt-5 space-y-3">
        {remainingSections.map((section, index) => {
          const sectionEntries = [...section.matchAll(/(\d+ pax)\s+(Rp\s?[\d.]+)/gi)].map((match) => ({ pax: match[1], price: match[2] }));
          const text = section.replace(/(\d+ pax)\s+(Rp\s?[\d.]+)/gi, "").replace(/^[:.\s]+/, "").trim();
          return (
            <div key={index}>
              {text && <h3 className="mb-2 text-sm font-bold text-[#0d1b2a]">{text.replace(/\.$/, "")}</h3>}
              {sectionEntries.length > 0 && <PriceTable entries={sectionEntries} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PriceTable({ entries }: { entries: PriceEntry[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden border border-[#dbe1e8] bg-[#dbe1e8] sm:grid-cols-3">
      {entries.map((entry) => (
        <div key={`${entry.pax}-${entry.price}`} className="bg-[#f5f6f8] px-3 py-3 sm:px-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5d6875]">{entry.pax}</p>
          <p className="mt-1 text-sm font-bold text-[#0d1b2a]">{entry.price}</p>
        </div>
      ))}
    </div>
  );
}

function StructuredPriceTable({ table, locale }: { table: TourPriceTable; locale: Locale }) {
  const isEnglish = locale === "en";
  const hasCouplePricing = table.sections.some((section) => section.unit === "couple");
  return (
    <section className="mt-6 border-t border-[#dbe1e8] pt-6" aria-labelledby="price-options-title">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{isEnglish ? "Price options" : "Pilihan harga"}</p>
          <h2 id="price-options-title" className="mt-2 font-display text-2xl text-[#0d1b2a]">{isEnglish ? "Package price" : "Harga paket"}</h2>
        </div>
        <p className="text-xs text-[#5d6875]">{isEnglish ? "Based on group size" : "Berdasarkan jumlah peserta"}</p>
      </div>
      <div className="space-y-5">
        {table.sections.map((section) => (
          <div key={section.label}>
            <h3 className="mb-2 text-sm font-bold text-[#0d1b2a]">{section.label}</h3>
            <PriceTable
              entries={section.prices.map((price) => ({
                pax: `${price.pax} ${section.unit === "couple" ? (isEnglish ? "couple" : "couple") : (isEnglish ? "people" : "orang")}`,
                price: formatCurrency(price.amount),
              }))}
            />
          </div>
        ))}
      </div>
      {table.notes && table.notes.length > 0 && (
        <div className="mt-5 border border-[#dbe1e8] bg-[#f5f6f8] p-4 text-sm leading-6 text-[#5d6875]">
          <p className="font-bold text-[#0d1b2a]">{isEnglish ? "Additional pricing" : "Harga tambahan"}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {table.notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        </div>
      )}
      <p className="mt-4 text-xs leading-5 text-[#5d6875]">{isEnglish ? "Prices are reference rates and may change based on date, availability, and field conditions." : "Harga merupakan referensi dan dapat berubah mengikuti tanggal, ketersediaan, dan kondisi di lapangan."}</p>
    </section>
  );
}

export default function TripDetail({ tour, locale = "id" }: { tour: Tour; locale?: Locale }) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const router = useRouter();
  const unit = locale === "en" ? "/ person" : tour.unit;
  const waUrl = buildWaUrl(tour.waMessage);
  const isOpenTrip = tour.categories.includes("opentrip");
  const minPax = "minPax" in tour ? tour.minPax : null;
  const jadwal = "jadwal" in tour ? tour.jadwal : null;
  const hargaWna = "hargaWnaDisplay" in tour ? tour.hargaWnaDisplay : null;
  const customNote = "customNote" in tour ? tour.customNote : null;
  const priceTable = tourPriceTables[tour.slug];

  return (
    <article className="bg-[#f5f6f8] text-[#17202c]">
      <div className="relative flex min-h-[460px] items-end overflow-hidden bg-[#0d1b2a] pb-12 pt-28 sm:min-h-[520px]">
        <Image
          src={tour.image}
          alt={tour.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[#0d1b2a]/65" />

        <div className="section-container relative z-10 w-full">
          <button
            type="button"
            onClick={() => router.back()}
            className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#dbeafe] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {d.trip.back}
          </button>

          <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#dbeafe]">
            <span className="font-semibold text-[#93c5fd]">{isOpenTrip ? "Open Trip" : tour.badge}</span>
            <span className="flex items-center gap-2 border-l border-white/30 pl-5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {tour.duration}
            </span>
          </div>

          <h1 className="max-w-4xl font-display text-4xl leading-tight text-white sm:text-6xl">
            {tour.title}
          </h1>

          <p className="mb-7 mt-5 max-w-2xl text-sm leading-7 text-[#dbeafe] sm:text-base">
            {tour.desc}
          </p>

          <div className="flex flex-wrap items-end gap-6">
            <div>
                <span className="block text-xs font-medium text-[#bfdbfe]">
                 {isOpenTrip ? d.trip.priceWni : "START FROM"}
               </span>
              <div className="mt-1 font-display text-3xl text-white sm:text-4xl">
                {tour.hargaDisplay}
                <span className="ml-1 font-sans text-sm text-[#bfdbfe]">{unit}</span>
              </div>
              {hargaWna && (
                <div className="mt-1 text-xs text-[#bfdbfe]">
                  {d.trip.priceWna}: {hargaWna} {unit}
                </div>
              )}
            </div>

            <WaLink
              href={waUrl}
              location="trip-hero"
              label={tour.slug}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {d.trip.order}
            </WaLink>
          </div>
        </div>
      </div>

      <div className="section-container grid grid-cols-1 gap-8 py-14 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          {"routes" in tour && tour.routes && (
            <section className="border border-[#dbe1e8] bg-white p-6 sm:p-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{d.trip.destination}</p>
              <div className="space-y-3 text-sm leading-6 text-[#5d6875]">
                {tour.routes.map((route, index) => (
                  <p key={index}>
                    <span className="font-semibold text-[#0d1b2a]">{route.opsi}: </span>
                    {route.destinasi}
                  </p>
                ))}
              </div>
              {priceTable ? <StructuredPriceTable table={priceTable} locale={locale} /> : customNote && <PriceBreakdown note={customNote} />}
            </section>
          )}

          <section className="border border-[#dbe1e8] bg-white p-6 sm:p-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">{d.trip.rundown}</p>
            <ol className="space-y-5">
              {tour.rundown.map((item, index) => (
                <li key={index} className="grid grid-cols-[76px_minmax(0,1fr)] gap-4 border-l-2 border-[#93c5fd] pl-4">
                  <div>
                    {"day" in item && item.day && <p className="text-xs font-semibold text-[#3b82f6]">{item.day}</p>}
                      {("time" in item) && <p className="mt-1 text-sm font-bold text-[#0d1b2a]">{item.time}</p>}
                  </div>
                  <p className="text-sm leading-6 text-[#5d6875]">{item.activity}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-[#dbe1e8] pt-5 text-sm text-[#0d1b2a]">
              <strong>
                {"Catatan: Itinerary bersifat flexible dan dapat berubah mengikuti kondisi lapangan dan atau peserta serta kondisi cuaca dan atau lingkungan."}
              </strong>
            </p>
          </section>

          <section className="grid gap-6 sm:grid-cols-2">
            <div className="border border-[#dbe1e8] bg-white p-6 sm:p-8">
              <h2 className="mb-4 font-display text-2xl text-[#0d1b2a]">{d.trip.includes}</h2>
              <ul className="space-y-3 text-sm leading-6 text-[#5d6875]">
                {tour.includes.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            <div className="border border-[#dbe1e8] bg-white p-6 sm:p-8">
              <h2 className="mb-4 font-display text-2xl text-[#0d1b2a]">{d.trip.excludes}</h2>
              <ul className="space-y-3 text-sm leading-6 text-[#5d6875]">
                {tour.excludes.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
          </section>

          <section className="border border-[#dbe1e8] bg-white p-6 sm:p-8">
            <h2 className="mb-4 font-display text-2xl text-[#0d1b2a]">{d.trip.terms}</h2>
            <ul className="space-y-3 text-sm leading-6 text-[#5d6875]">
              {tour.terms.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl text-[#0d1b2a]">{d.trip.faqTitle}</h2>
            <TripFAQ items={tour.faq} />
          </section>
        </div>

        <aside className="self-start lg:sticky lg:top-24">
          <div className="border border-[#dbe1e8] bg-white p-6 sm:p-7">
            <p className="text-xs font-medium text-[#5d6875]">{isOpenTrip ? d.trip.priceWni : d.trip.pricePackage}</p>
            <div className="mt-1 font-display text-3xl text-[#0d1b2a]">
              {tour.hargaDisplay}
              <span className="ml-1 font-sans text-sm text-[#5d6875]">{unit}</span>
            </div>
            {hargaWna && <p className="mt-1 text-xs text-[#5d6875]">{d.trip.priceWna}: {hargaWna} {unit}</p>}

            <dl className="mt-6 space-y-4 border-t border-[#dbe1e8] pt-5 text-sm text-[#5d6875]">
              <div className="flex items-start gap-3"><dt><Clock className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" /></dt><dd>{tour.duration}</dd></div>
              {jadwal && <div className="flex items-start gap-3"><dt className="font-semibold text-[#0d1b2a]">Jadwal</dt><dd>{jadwal}</dd></div>}
              {minPax && <div className="flex items-start gap-3"><dt className="font-semibold text-[#0d1b2a]">{d.trip.minPax}</dt><dd>{minPax} {d.trip.pax}</dd></div>}
              <div className="flex items-start gap-3"><dt><MapPin className="h-4 w-4 text-[#3b82f6]" aria-hidden="true" /></dt><dd>{tour.meetingPoint}</dd></div>
            </dl>

            <WaLink
              href={waUrl}
              location="trip-sidebar"
              label={tour.slug}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue mt-6 w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {d.trip.booking}
            </WaLink>
          </div>

          <div className="mt-4 border border-[#dbe1e8] bg-white p-6">
            <h2 className="font-display text-2xl text-[#0d1b2a]">{d.trip.gear}</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-[#5d6875]">
              {tour.gear.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
          </div>

          <div className="mt-4 border border-[#dbe1e8] bg-[#0d1b2a] p-6 text-white">
            <h2 className="font-display text-2xl">{locale === "en" ? "Need a vehicle?" : "Butuh kendaraan?"}</h2>
            <p className="mt-3 text-sm leading-6 text-[#dbeafe]">
              {locale === "en" ? "Choose a car or motorbike for the rest of your route." : "Pilih mobil atau motor untuk melanjutkan rute perjalanan Anda."}
            </p>
            <Link href={`${base}/sewa-armada`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#93c5fd] hover:text-white">
              {locale === "en" ? "View cars" : "Lihat sewa mobil"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
