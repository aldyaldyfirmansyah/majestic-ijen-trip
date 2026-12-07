import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import PaketWisata from "@/components/PaketWisata";

export const metadata: Metadata = {
  title: "Banyuwangi Open Trip – Ijen, Baluran, Menjangan",
  description:
    "Daily Banyuwangi open trips: Kawah Ijen Blue Fire, Baluran, Menjangan-Tabuhan. No minimum participants, budget-friendly.",
  alternates: {
    canonical: `${SITE_URL}/en/open-trip`,
    languages: {
      id: `${SITE_URL}/open-trip`,
      en: `${SITE_URL}/en/open-trip`,
      "x-default": `${SITE_URL}/open-trip`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/en/open-trip`,
    locale: "en_US",
    title: "Banyuwangi Open Trip – Majestic Ijen Trip",
    description:
      "Daily open trips: Kawah Ijen, Baluran, Menjangan-Tabuhan. No minimum participants.",
  },
};

export default function OpenTripPageEn() {
  return (
    <main className="pt-16">
      <PaketWisata locale="en" only="opentrip" />
    </main>
  );
}
