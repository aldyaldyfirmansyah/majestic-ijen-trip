import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import PaketWisata from "@/components/PaketWisata";

export const metadata: Metadata = {
  title: "Paket Wisata Banyuwangi – Private & Open Trip",
  description:
    "Paket wisata Banyuwangi: one day South Banyuwangi, Menjangan-Baluran, 2D1N, 3D2N, dan open trip Kawah Ijen. Harga transparan, guide lokal.",
  alternates: {
    canonical: `${SITE_URL}/paket-wisata`,
    languages: {
      id: `${SITE_URL}/paket-wisata`,
      en: `${SITE_URL}/en/paket-wisata`,
      "x-default": `${SITE_URL}/paket-wisata`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/paket-wisata`,
    title: "Paket Wisata Banyuwangi – Majestic Ijen Trip",
    description:
      "Paket wisata & open trip Banyuwangi: Kawah Ijen, Baluran, Menjangan, De Djawatan. Harga transparan.",
  },
};

export default function PaketWisataPage() {
  return (
    <main className="bg-[#f5f6f8]">
      <PaketWisata surface="page" />
    </main>
  );
}
