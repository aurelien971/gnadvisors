"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";
import { useContent } from "@/lib/useContent";

export default function WhoWeArePage() {
  const { lang } = useLang();
  const { data } = useContent("who-we-are", lang);
  const { data: assets } = useContent("assets", "who-we-are");

  const heroUrl = assets?.heroUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=80";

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
          <p className="text-base leading-[1.85] mb-4">{data.p4}</p>
          <p className="text-base leading-[1.85] mb-4">{data.p5}</p>
          <p className="text-base leading-[1.85] mb-4">{data.p6}</p>
        </div>
      </section>
    </div>
  );
}
