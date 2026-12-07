import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import PaketWisata from "@/components/PaketWisata";

export const metadata: Metadata = {
  title: "Open Trip Banyuwangi – Kawah Ijen, Baluran, Menjangan",
  description:
    "Open trip Banyuwangi berangkat harian: Kawah Ijen Blue Fire, Baluran, Menjangan-Tabuhan. Tanpa minimum peserta, harga hemat.",
  alternates: {
    canonical: `${SITE_URL}/open-trip`,
    languages: {
      id: `${SITE_URL}/open-trip`,
      en: `${SITE_URL}/en/open-trip`,
      "x-default": `${SITE_URL}/open-trip`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/open-trip`,
    title: "Open Trip Banyuwangi – Majestic Ijen Trip",
    description:
      "Open trip harian Kawah Ijen, Baluran, Menjangan-Tabuhan. Tanpa minimum peserta.",
  },
};

export default function OpenTripPage() {
  return (
    <main className="pt-16">
      <PaketWisata only="opentrip" />
    </main>
  );
}
