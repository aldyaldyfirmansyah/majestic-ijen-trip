import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import SewaArmada from "@/components/SewaArmada";

export const metadata: Metadata = {
  title: "Sewa Mobil Banyuwangi – Armada Terawat & Lepas Kunci",
  description:
    "Sewa mobil di Banyuwangi dengan pilihan lepas kunci atau driver untuk rute perjalanan Anda.",
  keywords: [
    "sewa mobil banyuwangi",
    "sewa avanza banyuwangi",
    "sewa innova banyuwangi",
    "rental mobil lepas kunci banyuwangi",
    "sewa hiace banyuwangi",
  ],
  alternates: {
    canonical: `${SITE_URL}/sewa-armada`,
    languages: {
      id: `${SITE_URL}/sewa-armada`,
      en: `${SITE_URL}/en/sewa-armada`,
      "x-default": `${SITE_URL}/sewa-armada`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/sewa-armada`,
    title: "Sewa Mobil Banyuwangi – Majestic Ijen Trip",
    description:
      "Mobil terawat di Banyuwangi dengan pilihan lepas kunci atau driver.",
  },
};

export default function SewaArmadaPage() {
  return (
    <main className="bg-[#0d1b2a]">
      <SewaArmada surface="page" />
    </main>
  );
}
