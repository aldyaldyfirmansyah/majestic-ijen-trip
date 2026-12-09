"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data";
import { getDict, getLocaleFromPath } from "@/lib/i18n";
import WaLink from "./WaLink";

export default function Footer() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: `${base}/#home`, label: d.footer.navHome },
    { href: `${base}/#keunggulan`, label: d.footer.navAdvantages },
    { href: `${base}/tentang-kami`, label: d.footer.navAbout },
    { href: `${base}/paket-wisata`, label: d.footer.navPackages },
    { href: `${base}/sewa-armada`, label: d.footer.navFleet },
    { href: `${base}/kalkulator-biaya`, label: d.footer.navCalculator },
    { href: `${base}/galeri`, label: d.footer.navGallery },
    { href: `${base}/kontak#faq`, label: d.footer.navFaq },
  ];

  const featuredLinks = [
    { href: `${base}/paket-wisata/one-day-south-banyuwangi`, label: d.footer.feat1 },
    { href: `${base}/paket-wisata/one-day-menjangan-baluran`, label: d.footer.feat2 },
    { href: `${base}/paket-wisata/2d1n`, label: d.footer.feat3 },
    { href: `${base}/paket-wisata/3d2n`, label: d.footer.feat4 },
    { href: `${base}/paket-wisata/kawah-ijen`, label: d.footer.feat5 },
    { href: `${base}/paket-wisata/baluran`, label: d.footer.feat6 },
    { href: `${base}/paket-wisata/menjangan-tabuhan`, label: d.footer.feat7 },
  ];

  return (
    <footer className="bg-[#05070a] border-t border-[#1a1f2e] pt-16 pb-8 text-gray-400 text-xs sm:text-sm">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link href={base || "/"} className="inline-flex items-center gap-3 mb-4 group">
              <div className="relative h-10 w-10 shrink-0">
                <Image
                  src="/LogoMajestic.png"
                  alt="Majestic Ijen Trip Logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.08em] text-white leading-none">
                  Majestic <span className="text-[#93c5fd]">Ijen Trip</span>
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-gray-500 uppercase mt-1">
                  Tour &bull; Travel &bull; Transport Banyuwangi
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed mb-4">{d.footer.brandDesc}</p>
            <div className="flex gap-3 text-blue">
              <a
                href="https://maps.app.goo.gl/cgjaRSSASGvZUwpL8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-[#131720] border border-[#1a1f2e] flex items-center justify-center hover:border-blue transition-colors"
                aria-label="Google Maps"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="font-outfit text-white font-bold text-sm uppercase tracking-wider mb-4">
              {d.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-blue transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Tours */}
          <div>
            <h4 className="font-outfit text-white font-bold text-sm uppercase tracking-wider mb-4">
              {d.footer.featured}
            </h4>
            <ul className="space-y-2 text-xs">
              {featuredLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-blue transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-outfit text-white font-bold text-sm uppercase tracking-wider mb-4">
              {d.footer.contact}
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 font-medium mb-1">{d.footer.officeOperationCheckpoint}</p>
                  <a
                    href="https://maps.app.goo.gl/cgjaRSSASGvZUwpL8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue transition-colors"
                  >
                    {d.footer.address}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue shrink-0" />
                <WaLink href={`https://wa.me/${WHATSAPP_NUMBER}`} location="footer" className="hover:text-blue transition-colors">
                  {d.footer.adminWa}
                </WaLink>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue shrink-0" />
                <span>majesticijentrip@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-blue shrink-0" />
                <span>{d.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1a1f2e] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {currentYear} Majestic Ijen Trip. {d.footer.rights}
          </div>
          <div className="flex items-center gap-4">
            <span>{d.footer.location}</span>
            <span>&bull;</span>
            <span className="text-blue">{d.footer.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
