import type { Metadata } from "next";
import Galeri from "@/components/Galeri";
import { SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "Galeri Banyuwangi",
  description: "Dokumentasi destinasi dan perjalanan Majestic Ijen Trip di Banyuwangi.",
  alternates: { canonical: `${SITE_URL}/galeri` },
};

export default function GalleryPage() {
  return <main className="pt-16 bg-[#0d1b2a]"><Galeri /></main>;
}
