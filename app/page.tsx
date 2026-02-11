"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";

export default function AboutPage() {
  const { tr } = useLang();

  return (
    <>
      <Hero
        imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80"
        title={tr("about.hero.title")}
        accent={tr("about.hero.accent")}
        subtitle={tr("about.hero.sub")}
      />

      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">
            {tr("about.subtitle")}
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">
            {tr("about.title")}
          </h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />

          <p className="text-base leading-[1.85] mb-4">{tr("about.p1")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("about.p2")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("about.p3")}</p>
        </div>
      </section>
    </>
  );
}
