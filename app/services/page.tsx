"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";

const serviceKeys = [
  "svc.s1", "svc.s2", "svc.s3", "svc.s4", "svc.s5", "svc.s6",
] as const;

export default function ServicesPage() {
  const { tr } = useLang();

  return (
    <>
      <Hero
        imageUrl="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80"
        title={tr("svc.hero.title")}
        accent={tr("svc.hero.accent")}
        subtitle={tr("svc.hero.sub")}
      />

      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">
            {tr("svc.subtitle")}
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">
            {tr("svc.title")}
          </h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />

          <p className="text-base leading-[1.85] mb-6">{tr("svc.intro")}</p>

          <ul className="space-y-4">
            {serviceKeys.map((key) => (
              <li key={key} className="gold-bullet text-base leading-[1.85]">
                {tr(key)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 px-8 bg-off-white">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">
            {tr("svc.clients.subtitle")}
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">
            {tr("svc.clients.title")}
          </h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85]">{tr("svc.clients.text")}</p>
        </div>
      </section>
    </>
  );
}
