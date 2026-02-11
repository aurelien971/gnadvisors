"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "./LangProvider";

const links = [
  { href: "/", label: "nav.about" as const },
  { href: "/who-we-are", label: "nav.who" as const },
  { href: "/services", label: "nav.services" as const },
  { href: "/contact", label: "nav.contact" as const },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-gold/15">
      <div className="max-w-[1200px] mx-auto px-8 flex items-center justify-between h-[72px]">
        <Link href="/" className="font-display text-xl font-semibold text-white tracking-wide">
          GN<span className="text-gold">Advisors</span>
        </Link>

        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>

        <ul
          className={`
            md:flex items-center gap-8 list-none
            max-md:fixed max-md:top-[72px] max-md:left-0 max-md:right-0
            max-md:bg-navy/[0.98] max-md:flex-col max-md:p-8 max-md:gap-5
            max-md:transition-transform max-md:duration-300
            ${open ? "max-md:flex max-md:translate-y-0" : "max-md:hidden max-md:-translate-y-full"}
          `}
        >
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`
                    nav-link text-sm uppercase tracking-wider transition-colors
                    ${isActive ? "text-white active" : "text-white/65 hover:text-white"}
                  `}
                >
                  {tr(l.label)}
                </Link>
              </li>
            );
          })}

          <li>
            <div className="flex border border-gold/40 rounded overflow-hidden ml-0 md:ml-4">
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 text-xs font-medium tracking-wider transition-all cursor-pointer
                  ${lang === "en" ? "bg-gold text-navy" : "bg-transparent text-white/50 hover:text-white"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`px-3 py-1.5 text-xs font-medium tracking-wider transition-all cursor-pointer
                  ${lang === "fr" ? "bg-gold text-navy" : "bg-transparent text-white/50 hover:text-white"}`}
              >
                FR
              </button>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
