import type { Metadata } from "next";
import { SITE_URL } from "@/lib/data";
import SewaArmada from "@/components/SewaArmada";

export const metadata: Metadata = {
  title: "Car Rental Banyuwangi – Well-Maintained Fleet",
  description:
    "Car rental in Banyuwangi with self-drive or driver options for planned routes and flexible days.",
  keywords: [
    "banyuwangi car rental",
    "rent car banyuwangi",
    "banyuwangi self drive rental",
    "banyuwangi hiace rental",
    "alphard rental banyuwangi",
  ],
  alternates: {
    canonical: `${SITE_URL}/en/sewa-armada`,
    languages: {
      id: `${SITE_URL}/sewa-armada`,
      en: `${SITE_URL}/en/sewa-armada`,
      "x-default": `${SITE_URL}/sewa-armada`,
    },
  },
  openGraph: {
    url: `${SITE_URL}/en/sewa-armada`,
    locale: "en_US",
    title: "Car Rental Banyuwangi – Majestic Ijen Trip",
    description:
      "Well-maintained cars in Banyuwangi with self-drive or driver options.",
  },
};

export default function SewaArmadaPageEn() {
  return (
    <main className="bg-[#0d1b2a]">
      <SewaArmada locale="en" surface="page" />
    </main>
  );
}
