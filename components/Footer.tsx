"use client";

import { useLang } from "./LangProvider";

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="bg-navy text-white/45 text-center py-10 px-8 text-sm">
      <p>
        &copy; 2025 <span className="text-gold">GN Advisors</span> Ltd. {tr("footer")}
      </p>
    </footer>
  );
}
