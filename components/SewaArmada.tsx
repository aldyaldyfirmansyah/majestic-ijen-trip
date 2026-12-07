"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Car, Bike, Check, MessageCircle, Shield, ArrowRight } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getArmadaMobil, getArmadaMotor } from "@/lib/data.en";
import { getDict, type Locale } from "@/lib/i18n";
import WaLink from "./WaLink";

export default function SewaArmada({
  locale = "id",
  teaser = false,
}: {
  locale?: Locale;
  teaser?: boolean;
}) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const [activeTab, setActiveTab] = useState<"car" | "bike">("car");
  const mobil = getArmadaMobil(locale);
  const motor = getArmadaMotor(locale);

  const currentList = activeTab === "car" ? mobil : motor;
  const shownList = teaser ? currentList.slice(0, 8) : currentList;

  return (
    <section id="sewa-armada" className="py-20 bg-[#0a0d14] relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="section-tag">
            <Shield className="w-4 h-4 text-blue" />
            {d.armada.tag}
          </div>
          <h2 className="font-outfit text-2xl sm:text-4xl font-extrabold text-white mb-4">
            {d.armada.title1} <span className="text-blue-gradient">{d.armada.title2}</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">{d.armada.subtitle}</p>
        </div>

        {/* Category Toggle */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab("car")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === "car"
                ? "bg-blue text-[#07090d] shadow-blue"
                : "bg-[#131720] text-gray-400 hover:text-white border border-[#1a1f2e]"
            }`}
          >
            <Car className="w-4 h-4" />
            {d.armada.carTab} ({mobil.length} {d.armada.options})
          </button>
          <button
            onClick={() => setActiveTab("bike")}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === "bike"
                ? "bg-blue text-[#07090d] shadow-blue"
                : "bg-[#131720] text-gray-400 hover:text-white border border-[#1a1f2e]"
            }`}
          >
            <Bike className="w-4 h-4" />
            {d.armada.bikeTab} ({motor.length} {d.armada.options})
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {shownList.map((unit) => {
            const waUrl = buildWaUrl(unit.waMessage);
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
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                    <span className="badge-bestseller max-w-[calc(100%-1rem)] truncate">{unit.badge}</span>
                  </div>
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

                    {/* Specs Grid */}
                    <div className="grid grid-cols-3 gap-1 sm:gap-2 py-2 sm:py-3 border-y border-[#dbe1e8] mb-3 sm:mb-4 text-center">
                      {unit.specs.map((sp, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          <span className="text-[10px] sm:text-[11px] text-[#5d6875] font-medium">{sp.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Perks List */}
                    <ul className="hidden sm:block space-y-1.5 mb-6 text-xs text-[#5d6875]">
                      {unit.perks.map((p, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                          <span className="leading-tight">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-[#dbe1e8] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-[#0d1b2a] font-outfit text-sm sm:text-base font-bold">
                        {unit.hargaDisplay}
                      </div>
                      <span className="text-[10px] text-[#5d6875]">{unit.unit}</span>
                    </div>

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
