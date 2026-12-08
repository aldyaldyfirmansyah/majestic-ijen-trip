"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { WHATSAPP_NUMBER } from "@/lib/data";
import { getDict, getLocaleFromPath } from "@/lib/i18n";
import WaLink from "./WaLink";

export default function Navbar() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const d = getDict(locale);
  const base = locale === "en" ? "/en" : "";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: `${base}/#home`, label: d.nav.home },
    { href: `${base}/tentang-kami`, label: d.nav.about },
    { href: `${base}/paket-wisata`, label: d.nav.packages },
    { href: `${base}/sewa-armada`, label: d.nav.fleet },
    { href: `${base}/kalkulator-biaya`, label: d.footer.navCalculator || "Kalkulator Biaya" },
    { href: `${base}/galeri`, label: d.nav.gallery },
    { href: `${base}/kontak`, label: "Kontak" },
  ];

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-[#0d1b2a]/95 backdrop-blur-md shadow-xl border-b border-white/10 py-3"
          : "bg-gradient-to-b from-[#0d1b2a]/90 via-[#0d1b2a]/50 to-transparent py-5"
      }`}
    >
      <div className="section-container flex items-center justify-between">
        {/* Logo & Brand */}
        <Link
          href={base || "/"}
          className="group flex items-center gap-3.5 focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl overflow-hidden bg-white shadow-md transition-transform duration-300 group-hover:scale-105">
            <Image 
              src="/LogoMajestic.png" 
              alt="Majestic Ijen Trip Logo" 
              fill 
              className="object-contain p-0.5" 
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white transition-colors group-hover:text-blue-300">
              Majestic Ijen Trip
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-blue-300/80">
              Tour & Travel Banyuwangi
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-1"
          aria-label="Navigasi utama"
        >
          {links.map((link) => {
            const isActive = pathname === link.href || (link.href !== base && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 text-[11px] font-medium transition-colors rounded-full ${
                  isActive
                    ? "text-white font-semibold bg-white/10"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Language toggle or secondary action placeholder if needed */}
          <Link
            href={locale === "en" ? "/" : "/en"}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors rounded-lg hover:bg-white/5 border border-white/10"
            title={locale === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
          >
            <Globe className="h-3.5 w-3.5 text-blue-400" />
            <span>{locale === "en" ? "ID" : "EN"}</span>
          </Link>

          {/* WhatsApp CTA Button */}
          <WaLink
            href={waUrl}
            location="navbar"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 transition-all duration-300 rounded-full shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:translate-y-0"
            aria-label="Hubungi Majestic Ijen Trip via WhatsApp"
          >
            <Phone className="h-4 w-4 fill-current" />
            <span>Hubungi Kami</span>
          </WaLink>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-md border border-white/15 transition-all duration-200 hover:bg-white/20 hover:border-blue-400 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="absolute inset-x-0 top-full bg-[#0d1b2a]/98 backdrop-blur-xl border-b border-white/15 px-6 py-6 shadow-2xl xl:hidden animate-fadeIn">
          <nav className="flex flex-col space-y-2" aria-label="Navigasi mobile">
            {links.map((link) => {
              const isActive = pathname === link.href || (link.href !== base && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? "bg-blue-600/20 text-blue-400 font-semibold border border-blue-500/30"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
              <Link
                href={locale === "en" ? "/" : "/en"}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-300 bg-white/5 rounded-xl border border-white/10"
              >
                <Globe className="h-4 w-4 text-blue-400" />
                <span>{locale === "en" ? "Bahasa Indonesia" : "English Version"}</span>
              </Link>

              <WaLink
                href={waUrl}
                location="navbar-mobile"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl shadow-lg shadow-blue-600/30"
              >
                <Phone className="h-4 w-4 fill-current" />
                <span>Hubungi via WhatsApp</span>
              </WaLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

