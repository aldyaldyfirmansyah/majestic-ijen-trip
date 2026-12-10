"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Shield, ArrowRight, X, Check, Calendar, MapPin, ExternalLink } from "lucide-react";
import { buildWaUrl } from "@/lib/data";
import { getArmadaMobil } from "@/lib/data.en";
import { getDict, type Locale } from "@/lib/i18n";
import AtmosphereBackdrop from "./AtmosphereBackdrop";
import WaLink from "./WaLink";

interface ArmadaUnit {
  id: string;
  title: string;
  badge: string;
  transmission: string;
  harga: number;
  hargaDisplay: string;
  unit: string;
  routePrices?: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  specs: { icon: string; label: string }[];
  perks: string[];
  waMessage: string;
}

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
  const mobil = getArmadaMobil(locale) as unknown as ArmadaUnit[];
  const shownList = teaser ? mobil.slice(0, 9) : mobil;
  const Heading = isPage ? "h1" : "h2";

  // Modal State
  const [selectedUnit, setSelectedUnit] = useState<ArmadaUnit | null>(null);
  const [selectedOptionType, setSelectedOptionType] = useState<"city" | "airport" | "dropoff" | "">("");
  const [cityDays, setCityDays] = useState<number>(1);
  const [dropoffDestination, setDropoffDestination] = useState<string>("Surabaya / Malang");

  const handleOpenModal = (unit: ArmadaUnit) => {
    setSelectedUnit(unit);
    setSelectedOptionType("city");
    setCityDays(1);
    setDropoffDestination("Surabaya / Malang");
  };

  const handleCloseModal = () => {
    setSelectedUnit(null);
  };

  const generateCustomWaUrl = () => {
    if (!selectedUnit) return "#";
    
    let optionText = "";
    if (selectedOptionType === "city") {
      optionText = `City Tour (${cityDays} Hari)`;
    } else if (selectedOptionType === "airport") {
      optionText = `Drop off Bandara BWI`;
    } else if (selectedOptionType === "dropoff") {
      optionText = `Drop off ${dropoffDestination} (Apakah bisa?)`;
    } else {
      optionText = `Sewa Umum`;
    }

    const message = `Halo Majestic Ijen Trip! Saya ingin memesan/bertanya mengenai:\n\n*Armada:* ${selectedUnit.title}\n*Opsi:* ${optionText}\n\nMohon info ketersediaan dan detail harga lebih lanjut. Terima kasih!`;
    return buildWaUrl(message);
  };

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
            const routePrices = unit.routePrices ?? [];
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

                    <button
                      onClick={() => handleOpenModal(unit)}
                      className="btn-blue w-full sm:w-auto text-xs px-3 py-2 justify-center cursor-pointer inline-flex items-center gap-1.5 font-bold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      {d.armada.rent}
                    </button>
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

      {/* Booking Options Modal */}
      {selectedUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#131720] border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden text-white p-6 sm:p-8">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                Pilih Varian & Opsi Sewa
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold mt-2 text-white">
                {selectedUnit.title}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                Fasilitas sudah termasuk: Driver, Bahan Bakar (Bensin/Solar), dan Tol (khusus drop off luar kota).
              </p>
            </div>

            {/* Selection Form */}
            <div className="space-y-4 mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                Pilih Jenis Layanan
              </label>
              
              <div className="grid grid-cols-1 gap-2.5">
                {/* Option 1: City Tour */}
                <div
                  onClick={() => setSelectedOptionType("city")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col gap-2 ${
                    selectedOptionType === "city"
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-lg"
                      : "bg-[#1a2130] border-gray-800 text-gray-300 hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedOptionType === "city" ? "border-blue-400 bg-blue-500" : "border-gray-500"}`}>
                        {selectedOptionType === "city" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <span className="font-bold text-sm">City Tour</span>
                    </div>
                    <span className="text-xs text-blue-300 font-semibold">Opsi Durasi Hari</span>
                  </div>

                  {selectedOptionType === "city" && (
                    <div className="mt-2 pt-2 border-t border-blue-500/20 flex items-center justify-between">
                      <span className="text-xs text-gray-300">Berapa hari?</span>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCityDays(num);
                            }}
                            className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                              cityDays === num
                                ? "bg-blue-600 text-white shadow"
                                : "bg-black/30 text-gray-300 hover:bg-black/50 border border-gray-700"
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Option 2: Airport Shuttle BWI */}
                <div
                  onClick={() => setSelectedOptionType("airport")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedOptionType === "airport"
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-lg"
                      : "bg-[#1a2130] border-gray-800 text-gray-300 hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedOptionType === "airport" ? "border-blue-400 bg-blue-500" : "border-gray-500"}`}>
                      {selectedOptionType === "airport" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="font-bold text-sm">Drop off Bandara BWI</span>
                  </div>
                  <span className="text-xs text-gray-400">Antar Bandara Banyuwangi</span>
                </div>

                {/* Option 3: Drop off Sby/Mlg or others */}
                <div
                  onClick={() => setSelectedOptionType("dropoff")}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col gap-2 ${
                    selectedOptionType === "dropoff"
                      ? "bg-blue-600/20 border-blue-500 text-white shadow-lg"
                      : "bg-[#1a2130] border-gray-800 text-gray-300 hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedOptionType === "dropoff" ? "border-blue-400 bg-blue-500" : "border-gray-500"}`}>
                        {selectedOptionType === "dropoff" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <span className="font-bold text-sm">Drop off Luar Kota (Sby/Mlg / Lainnya)</span>
                    </div>
                    <span className="text-xs text-blue-300 font-semibold">Cek Ketersediaan</span>
                  </div>

                  {selectedOptionType === "dropoff" && (
                    <div className="mt-2 pt-2 border-t border-blue-500/20 flex items-center gap-2">
                      <span className="text-xs text-gray-300 shrink-0">Tujuan:</span>
                      <select
                        value={dropoffDestination}
                        onChange={(e) => {
                          e.stopPropagation();
                          setDropoffDestination(e.target.value);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-black/40 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="Surabaya / Malang">Surabaya / Malang (Apakah bisa?)</option>
                        <option value="Bali">Bali</option>
                        <option value="Bromo">Bromo</option>
                        <option value="Lainnya">Lainnya (Spesifik via WhatsApp)</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Note */}
            <div className="mb-6 p-3 rounded-lg bg-blue-950/40 border border-blue-500/20 text-xs text-blue-200">
              <p className="font-semibold mb-1">Catatan Penting:</p>
              <p className="text-gray-300">Untuk permintaan spesifik silahkan hubungi kami melalui WhatsApp.</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCloseModal}
                className="w-1/3 py-2.5 rounded-xl text-xs font-bold text-gray-300 bg-gray-800 hover:bg-gray-700 transition-colors"
              >
                Batal
              </button>
              <WaLink
                href={generateCustomWaUrl()}
                location="armada-modal"
                label={selectedUnit.id}
                target="_blank"
                className="w-2/3 btn-blue py-2.5 text-xs justify-center font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                Lanjutkan ke WhatsApp
              </WaLink>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
