import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { openTrip, SITE_URL, SITE_NAME } from "@/lib/data";
import { getOpenTrip } from "@/lib/data.en";
import TripDetail from "@/components/TripDetail";

export function generateStaticParams() {
  return openTrip.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = openTrip.find((t) => t.slug === slug);
  if (!tour) return {};

  const url = `${SITE_URL}/open-trip/${tour.slug}`;
  return {
    title: `${tour.title} – ${tour.hargaDisplay}`,
    description: tour.desc,
    keywords: [
      tour.title,
      "open trip banyuwangi",
      `${tour.shortTitle} banyuwangi`,
      "open trip murah banyuwangi",
    ],
    alternates: {
      canonical: url,
      languages: { id: url, en: `${SITE_URL}/en/open-trip/${tour.slug}`, "x-default": url },
    },
    openGraph: {
      type: "article",
      url,
      title: `${tour.title} | ${SITE_NAME}`,
      description: tour.desc,
      images: [{ url: tour.image, width: 1200, height: 630, alt: tour.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: tour.title,
      description: tour.desc,
      images: [tour.image],
    },
  };
}

export default async function OpenTripDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getOpenTrip("id").find((t) => t.slug === slug);
  if (!tour) notFound();

  const url = `${SITE_URL}/open-trip/${tour.slug}`;
  const offers = [
    {
      "@type": "Offer",
      name: "WNI",
      url,
      priceCurrency: "IDR",
      price: tour.harga,
      availability: "https://schema.org/InStock",
    },
  ];
  if ("hargaWna" in tour && tour.hargaWna) {
    offers.push({
      "@type": "Offer",
      name: "WNA",
      url,
      priceCurrency: "IDR",
      price: tour.hargaWna,
      availability: "https://schema.org/InStock",
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: tour.title,
        description: tour.desc,
        image: `${SITE_URL}${tour.image}`,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Open Trip", item: `${SITE_URL}/open-trip` },
          { "@type": "ListItem", position: 3, name: tour.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: tour.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TripDetail tour={tour} locale="id" />
    </>
  );
}
