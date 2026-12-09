import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import PaketWisata from "@/components/PaketWisata";

export const metadata: Metadata = {
  title: "Banyuwangi Tour Packages – Private & Open Trip",
  description:
    "Banyuwangi tour packages: one day South Banyuwangi, Menjangan-Baluran, 2D1N, 3D2N, and Kawah Ijen open trip. Local guide, transparent pricing.",
  alternates: {
    canonical: `${SITE_URL}/en/paket-wisata`,
    languages: {
      id: `${SITE_URL}/paket-wisata`,
      en: `${SITE_URL}/en/paket-wisata`,
      "x-default": `${SITE_URL}/paket-wisata`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/en/paket-wisata`,
    locale: "en_US",
    title: "Banyuwangi Tour Packages – Majestic Ijen Trip",
    description:
      "Banyuwangi tour & open trip packages: Kawah Ijen, Baluran, Menjangan, De Djawatan. Transparent pricing.",
  },
};

export default function PaketWisataPageEn() {
  return (
    <main className="bg-[#f5f6f8]">
      <PaketWisata locale="en" surface="page" />
    </main>
  );
}
