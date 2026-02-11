"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";
import { useContent } from "@/lib/useContent";

export default function AboutPage() {
  const { lang } = useLang();
  const { data } = useContent("about", lang);
  const { data: assets } = useContent("assets", "about");

  const heroUrl = assets?.heroUrl || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80";

  if (!data) return <div className="h-screen" />;

  return (
    <div>
      <Hero imageUrl={heroUrl} title={data.heroTitle || ""} accent={data.heroAccent || ""} subtitle={data.heroSub || ""} />
      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">{data.subtitle}</p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">{data.title}</h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85] mb-4">{data.p1}</p>
          <p className="text-base leading-[1.85] mb-4">{data.p2}</p>
          <p className="text-base leading-[1.85] mb-4">{data.p3}</p>
        </div>
      </section>
    </div>
  );
}
