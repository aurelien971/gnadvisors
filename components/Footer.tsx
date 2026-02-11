"use client";

import { useLang } from "./LangProvider";
import { useContent } from "@/lib/useContent";

export default function Footer() {
  const { lang } = useLang();
  const { data } = useContent("nav", lang);

  return (
    <footer className="bg-navy text-white/45 text-center py-10 px-8 text-sm">
      <p>&copy; 2025 <span className="text-gold">GN Advisors</span> Ltd. {data?.footer || "All rights reserved."}</p>
    </footer>
  );
}
