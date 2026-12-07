"use client";

import { useState } from "react";
import Image from "next/image";
import { Compass, Car, Send, MessageCircle } from "lucide-react";
import { buildWaUrl, WHATSAPP_NUMBER } from "@/lib/data";
import { getDict, type Locale } from "@/lib/i18n";
import { trackWaClick } from "@/lib/analytics";
import WaLink from "./WaLink";

const heroImage = {
  src: "/images/destinasi/kawahijen.jpg",
  alt: "Kawah Ijen, Banyuwangi",
};

export default function Hero({ locale = "id" }: { locale?: Locale }) {
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const [activeTab, setActiveTab] = useState<"wisata" | "rental">("wisata");

  // Wisata form
  const [wisataPkg, setWisataPkg] = useState("One Day Tour South Banyuwangi");
  const [wisataDate, setWisataDate] = useState("");
  const [wisataPax, setWisataPax] = useState("3 - 5 Orang");
  const [wisataType, setWisataType] = useState("Private Trip");

  // Rental form
  const [rentalVehicle, setRentalVehicle] = useState("Toyota Innova Reborn");
  const [rentalDate, setRentalDate] = useState("");
  const [rentalDuration, setRentalDuration] = useState("1 Hari (24 Jam)");
  const [rentalOption, setRentalOption] = useState("Mobil + Driver + BBM");

  const handleWisataSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `${d.hero.msgTour} *${wisataPkg}*:\n- ${d.hero.msgDate}: ${wisataDate || d.hero.msgNotSet}\n- ${d.hero.msgParticipants}: ${wisataPax}\n- ${d.hero.msgTripType}: ${wisataType}\n${d.hero.waWisata}`;
    trackWaClick("hero-form-wisata", wisataPkg);
    window.open(buildWaUrl(msg), "_blank");
  };

  const handleRentalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `${d.hero.msgRental} *${rentalVehicle}*:\n- ${d.hero.msgRentalDate}: ${rentalDate || d.hero.msgNotSet}\n- ${d.hero.msgDuration}: ${rentalDuration}\n- ${d.hero.msgService}: ${rentalOption}\n${d.hero.waRental}`;
    trackWaClick("hero-form-rental", rentalVehicle);
    window.open(buildWaUrl(msg), "_blank");
  };

  const directWaPesanan = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    d.hero.waDirect
  )}`;

  return (
    <section id="home" className="relative flex min-h-[640px] items-center overflow-visible pb-24 pt-28 sm:min-h-[700px] sm:pb-28">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.42] contrast-[1.05]"
        />

        <div className="absolute inset-0 bg-[#0d1b2a]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a]/95 via-[#0d1b2a]/65 to-[#0d1b2a]/20" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#f5f6f8] to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl mr-auto text-left flex flex-col items-start">
          {/* Headline */}
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-[1.12] tracking-tight mb-8 max-w-2xl">
            <span className="block">{d.hero.title1}</span>
            <span className="block">{d.hero.title2}</span>
          </h1>

          {/* Primary action */}
          <div className="flex flex-col items-stretch gap-4 mb-10 w-full max-w-xl sm:flex-row sm:items-center sm:gap-6">
            <WaLink
              href={directWaPesanan}
              location="hero-direct"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-blue min-h-12 w-full px-7 text-base sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{d.hero.ctaWhatsapp}</span>
            </WaLink>

            <div className="flex items-center gap-6">
              <a
                href={`${base}/paket-wisata`}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[#dbeafe] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {d.hero.viewPackages}
              </a>
              <a
                href={`${base}/sewa-armada`}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[#dbeafe] underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {d.hero.rentFleet}
              </a>
            </div>
          </div>

          {/* Quick Search Widget */}
          <div className="rounded-2xl bg-[#0f1218]/90 border border-[#1a1f2e] p-5 sm:p-6 backdrop-blur-md shadow-2xl w-full text-left">
            {/* Tabs */}
            <div className="flex border-b border-[#1a1f2e] pb-3 mb-4 gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("wisata")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "wisata"
                    ? "bg-blue text-[#07090d] font-bold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Compass className="w-4 h-4" />
                {d.hero.tabTour}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("rental")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === "rental"
                    ? "bg-blue text-[#07090d] font-bold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Car className="w-4 h-4" />
                {d.hero.tabRental}
              </button>
            </div>

            {/* Wisata Form */}
            {activeTab === "wisata" && (
              <form onSubmit={handleWisataSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelDestination}
                  </label>
                  <select
                    value={wisataPkg}
                    onChange={(e) => setWisataPkg(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    {locale === "en" ? (
                      <>
                        <option value="One Day Tour South Banyuwangi">One Day South Banyuwangi - Rp 450,000</option>
                        <option value="One Day Tour Menjangan & Baluran">One Day Menjangan & Baluran - Rp 650,000</option>
                        <option value="2 Days 1 Night (2D1N)">2D1N (Ijen, Green Bay, Djawatan) - Rp 1,500,000</option>
                        <option value="3 Days 2 Nights (3D2N)">3D2N Best Value (All-In) - Rp 1,800,000</option>
                      </>
                    ) : (
                      <>
                        <option value="One Day Tour South Banyuwangi">One Day South Banyuwangi - Rp 450.000</option>
                        <option value="One Day Tour Menjangan & Baluran">One Day Menjangan & Baluran - Rp 650.000</option>
                        <option value="Paket 2 Hari 1 Malam (2D1N)">Paket 2D1N (Ijen, Green Bay, Djawatan) - Rp 1.500.000</option>
                        <option value="Paket 3 Hari 2 Malam (3D2N)">Paket 3D2N Best Value (All-In) - Rp 1.800.000</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelDate}
                  </label>
                  <input
                    type="date"
                    value={wisataDate}
                    onChange={(e) => setWisataDate(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelParticipants}
                  </label>
                  <select
                    value={wisataPax}
                    onChange={(e) => setWisataPax(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    <option value="1 - 2 Orang">{d.hero.pax1}</option>
                    <option value="3 - 5 Orang">{d.hero.pax2}</option>
                    <option value="6 - 10 Orang">{d.hero.pax3}</option>
                    <option value="11+ Orang">{d.hero.pax4}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelTripType}
                  </label>
                  <select
                    value={wisataType}
                    onChange={(e) => setWisataType(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    <option value="Private Trip">{d.hero.typePrivate}</option>
                    <option value="Open Trip">{d.hero.typeOpen}</option>
                    <option value="Custom Itinerary">{d.hero.typeCustom}</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button type="submit" className="btn-blue w-full justify-center text-xs py-2.5">
                    <Send className="w-3.5 h-3.5" />
                    {d.hero.btnConsult}
                  </button>
                </div>
              </form>
            )}

            {/* Rental Form */}
            {activeTab === "rental" && (
              <form onSubmit={handleRentalSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelVehicle}
                  </label>
                  <select
                    value={rentalVehicle}
                    onChange={(e) => setRentalVehicle(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    <option value="Toyota Alphard New">Toyota Alphard New</option>
                    <option value="Toyota HiAce Premio Luxury">HiAce Premio (14 Seat)</option>
                    <option value="Toyota Fortuner VRZ">Fortuner VRZ (SUV 4x4)</option>
                    <option value="Toyota HiAce Commuter">HiAce Commuter (15 Seat)</option>
                    <option value="Toyota Innova Zenix Hybrid">Innova Zenix Hybrid</option>
                    <option value="Toyota Innova Reborn">Innova Reborn</option>
                    <option value="Mitsubishi Xpander Cross">Mitsubishi Xpander</option>
                    <option value="Toyota All New Veloz">Toyota Veloz</option>
                    <option value="Toyota All New Avanza">All New Avanza</option>
                    <option value="Daihatsu All New Xenia">All New Xenia</option>
                    <option value="Honda All New Brio RS">Honda Brio</option>
                    <option value="Toyota All New Agya GR">Toyota Agya</option>
                    <option value="Honda PCX 160 ABS">Honda PCX 160</option>
                    <option value="Yamaha NMax 155 Connected">Yamaha NMax 155</option>
                    <option value="Honda Stylo 160">Honda Stylo 160</option>
                    <option value="Honda Vario 160">Honda Vario</option>
                    <option value="Honda Scoopy Prestige">Honda Scoopy</option>
                    <option value="Honda BeAT FI">Honda BeAT</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelRentalDate}
                  </label>
                  <input
                    type="date"
                    value={rentalDate}
                    onChange={(e) => setRentalDate(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelDuration}
                  </label>
                  <select
                    value={rentalDuration}
                    onChange={(e) => setRentalDuration(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    <option value="1 Hari (24 Jam)">{d.hero.duration1}</option>
                    <option value="2 Hari">{d.hero.duration2}</option>
                    <option value="3 Hari">{d.hero.duration3}</option>
                    <option value="4+ Hari">{d.hero.duration4}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-300">
                    {d.hero.labelService}
                  </label>
                  <select
                    value={rentalOption}
                    onChange={(e) => setRentalOption(e.target.value)}
                    className="bg-[#131720] border border-[#1a1f2e] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue"
                  >
                    <option value="Mobil + Driver + BBM">{d.hero.service1}</option>
                    <option value="Lepas Kunci">{d.hero.service2}</option>
                    <option value="Antar Jemput">{d.hero.service3}</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button type="submit" className="btn-blue w-full justify-center text-xs py-2.5">
                    <Send className="w-3.5 h-3.5" />
                    {d.hero.btnCheckUnit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
