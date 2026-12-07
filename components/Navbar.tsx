"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall } from "lucide-react";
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
    { href: `${base}/open-trip`, label: "Open Trip" },
    { href: `${base}/sewa-armada`, label: d.nav.fleet },
    { href: `${base}/galeri`, label: d.nav.gallery },
    { href: `${base}/kontak`, label: "Kontak" },
  ];
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Majestic Ijen Trip, saya ingin konsultasi perjalanan di Banyuwangi.")}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${scrolled || open ? "bg-[#0d1b2a] shadow-lg" : "bg-[#0d1b2a]/80"}`}>
      <div className="section-container flex min-h-[76px] items-center justify-between gap-5">
        <Link href={base || "/"} className="flex min-w-0 items-center gap-3 text-white" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#60a5fa] font-display text-xl text-[#93c5fd]">M</span>
          <span className="min-w-0"><strong className="block truncate font-display text-lg font-semibold tracking-wide sm:text-2xl">Majestic Ijen Trip</strong><small className="hidden text-[9px] uppercase tracking-[0.18em] text-[#bfdbfe] sm:block">Tour & Travel Banyuwangi</small></span>
        </Link>
        <nav className="hidden items-center gap-2 xl:flex" aria-label="Navigasi utama">
          {links.map((link) => <Link key={link.href} href={link.href} className="min-h-10 border border-white/20 px-3 py-2 text-xs font-semibold text-[#dbeafe] transition-colors hover:border-[#60a5fa] hover:text-white">{link.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <WaLink href={waUrl} location="navbar" target="_blank" rel="noopener noreferrer" aria-label="Hubungi Majestic Ijen Trip via WhatsApp" className="btn-blue hidden sm:inline-flex"><PhoneCall className="h-4 w-4" />Hubungi kami</WaLink>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Tutup menu" : "Buka menu"} className="inline-flex h-11 w-11 items-center justify-center border border-white/25 text-white hover:border-[#60a5fa] hover:text-[#93c5fd] xl:hidden">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </div>
      {open && <div className="border-t border-white/10 bg-[#0d1b2a] px-5 py-5 xl:hidden"><nav className="section-container space-y-2" aria-label="Navigasi mobile">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center border border-white/15 px-4 text-sm font-semibold text-[#dbeafe] hover:border-[#60a5fa] hover:text-white">{link.label}</Link>)}<WaLink href={waUrl} location="navbar-mobile" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="btn-blue mt-4 w-full"><PhoneCall className="h-4 w-4" />Hubungi kami via WhatsApp</WaLink></nav></div>}
    </header>
  );
}
