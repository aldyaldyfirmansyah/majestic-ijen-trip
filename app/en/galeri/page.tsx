import type { Metadata } from "next";
import Galeri from "@/components/Galeri";
import { SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Banyuwangi Documentation",
  description: "Destination and trip documentation from Majestic Ijen Trip in Banyuwangi.",
  alternates: {
    canonical: `${SITE_URL}/en/galeri`,
    languages: {
      id: `${SITE_URL}/galeri`,
      en: `${SITE_URL}/en/galeri`,
      "x-default": `${SITE_URL}/galeri`,
    },
  },
};

export default function GalleryPageEn() {
  return <main className="pt-16 bg-[#0d1b2a]"><Galeri locale="en" /></main>;
}
