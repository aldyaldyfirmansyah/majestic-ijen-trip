import type { Metadata } from "next";
import Kalkulator from "@/components/Kalkulator";
import { SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kalkulator Biaya Perjalanan",
  description: "Hitung estimasi biaya paket wisata atau sewa kendaraan di Banyuwangi.",
  alternates: { canonical: `${SITE_URL}/kalkulator-biaya` },
};

export default function CalculatorPage() {
  return <main className="pt-16 bg-[#f5f6f8]"><Kalkulator /></main>;
}
