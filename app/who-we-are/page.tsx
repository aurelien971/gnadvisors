"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";

export default function WhoWeArePage() {
  const { tr } = useLang();

  return (
    <>
      <Hero
        imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=80"
        title={tr("who.hero.title")}
        accent={tr("who.hero.accent")}
        subtitle={tr("who.hero.sub")}
      />

      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">
            {tr("who.subtitle")}
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">
            {tr("who.title")}
          </h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />

          <p className="text-base leading-[1.85] mb-4">{tr("who.p1")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("who.p2")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("who.p3")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("who.p4")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("who.p5")}</p>
          <p className="text-base leading-[1.85] mb-4">{tr("who.p6")}</p>
        </div>
      </section>
    </>
  );
}
