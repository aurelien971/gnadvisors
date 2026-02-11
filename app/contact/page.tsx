"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";

export default function ContactPage() {
  const { tr } = useLang();

  return (
    <div>
      <Hero
        imageUrl="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400&q=80"
        title={tr("con.hero.title")}
        accent={tr("con.hero.accent")}
        subtitle={tr("con.hero.sub")}
      />

      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">
            {tr("con.subtitle")}
          </p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">
            {tr("con.title")}
          </h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85] mb-6">{tr("con.text")}</p>

          <div className="bg-white border border-[#e0ddd6] rounded-lg p-10 mt-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">
                ✉
              </div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">Email</p>
                <a href="mailto:Guillaume@gn-advisors.co.uk" className="text-navy font-medium hover:text-gold transition-colors">Guillaume@gn-advisors.co.uk</a>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-5">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">
                ✆
              </div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">Phone</p>
                <a href="tel:+447492322292" className="text-navy font-medium hover:text-gold transition-colors">+44 7492 322 292</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">
                ⌖
              </div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">Location</p>
                <p className="font-medium">London, United Kingdom</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}