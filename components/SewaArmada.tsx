"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Shield, ArrowRight } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getArmadaMobil } from "@/lib/data.en";
import { getDict, type Locale } from "@/lib/i18n";
import AtmosphereBackdrop from "./AtmosphereBackdrop";
import WaLink from "./WaLink";

export default function SewaArmada({
  locale = "id",
  teaser = false,
  surface = "default",
}: {
  locale?: Locale;
  teaser?: boolean;
  surface?: "default" | "page";
}) {
  const d = getDict(locale);
  const isPage = surface === "page";
  const base = locale === "en" ? "/en" : "";
  const mobil = getArmadaMobil(locale);
  const shownList = teaser ? mobil.slice(0, 9) : mobil;
  const Heading = isPage ? "h1" : "h2";

  return (
    <section
      id="sewa-armada"
      className={`relative overflow-hidden atmosphere-navy text-white ${
        isPage ? "pt-32 pb-20" : "py-20"
      }`}
    >
      {isPage && (
        <AtmosphereBackdrop
          photo="/images/paketwisata/bromo.jpg"
          tone="navy"
          photoOpacity="medium"
          priority
        />
      )}
      <div className="section-container relative z-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="section-tag section-tag-light">
            <Shield className="h-4 w-4" />
            {d.armada.tag}
          </div>
          <Heading className="font-display mb-4 text-2xl font-extrabold text-white sm:text-4xl">
            {d.armada.title1} <span className="text-[#93c5fd]">{d.armada.title2}</span>
          </Heading>
          <p className="text-sm text-[#cbd5e1] sm:text-base">{d.armada.subtitle}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {shownList.map((unit) => {
            const waUrl = buildWaUrl(unit.waMessage);
            const routePrices = "routePrices" in unit ? unit.routePrices ?? [] : [];
            return (
              <div key={unit.id} className="card-dark flex flex-col group">
                {/* Thumbnail */}
                <div className="relative h-28 w-full overflow-hidden sm:h-48">
                  <Image
                    src={unit.image}
                    alt={unit.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-3 sm:p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2 sm:mb-3">
                      <h3 className="font-outfit text-sm sm:text-base font-bold text-[#0d1b2a] group-hover:text-[#3b82f6] transition-colors">
                        {unit.title}
                      </h3>
                      <span className="hidden sm:inline-flex text-[10px] text-[#5d6875] bg-[#f5f6f8] px-2 py-0.5 rounded border border-[#dbe1e8] shrink-0">
                        {unit.transmission}
                      </span>
                    </div>

                    {routePrices.length > 0 && (
                      <div className="mt-4 border-y border-[#dbe1e8] py-3">
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5d6875]">
                          Termasuk driver, BBM, dan tol
                        </p>
                        <dl className="space-y-1.5">
                          {routePrices.map((route) => (
                            <div key={route.label} className="flex items-start justify-between gap-2 text-[11px] leading-4">
                              <dt className="text-[#5d6875]">{route.label}</dt>
                              <dd className="shrink-0 font-bold text-[#0d1b2a]">{route.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-[#dbe1e8] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    {routePrices.length === 0 && (
                      <span className="text-xs text-[#5d6875]">Tarif rute via WhatsApp</span>
                    )}

                    <WaLink
                      href={waUrl}
                      location="armada-card"
                      label={unit.id}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-blue w-full sm:w-auto text-xs px-3 py-2 justify-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {d.armada.rent}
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
              href={`${base}/sewa-armada`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#07090d] bg-blue-gradient shadow-blue hover:brightness-110 transition-all"
            >
              {locale === "en" ? "View all vehicles" : "Lihat semua armada"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
