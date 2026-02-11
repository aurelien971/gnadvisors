"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";
import { useContent } from "@/lib/useContent";

export default function ServicesPage() {
  const { lang } = useLang();
  const { data } = useContent("services", lang);
  const { data: assets } = useContent("assets", "services");

  const heroUrl = assets?.heroUrl || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80";

  if (!data) return <div className="h-screen" />;

  const serviceKeys = ["s1", "s2", "s3", "s4", "s5", "s6"];

  return (
    <div>
      <Hero imageUrl={heroUrl} title={data.heroTitle || ""} accent={data.heroAccent || ""} subtitle={data.heroSub || ""} />
      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">{data.subtitle}</p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">{data.title}</h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85] mb-6">{data.intro}</p>
          <ul className="space-y-4">
            {serviceKeys.map((k) => data[k] ? (
              <li key={k} className="gold-bullet text-base leading-[1.85]">{data[k]}</li>
            ) : null)}
          </ul>
        </div>
      </section>
      <section className="py-20 px-8 bg-off-white">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">{data.clientsSubtitle}</p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">{data.clientsTitle}</h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85]">{data.clientsText}</p>
        </div>
      </section>
    </div>
  );
}
