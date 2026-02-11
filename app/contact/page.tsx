"use client";

import Hero from "@/components/Hero";
import { useLang } from "@/components/LangProvider";
import { useContent } from "@/lib/useContent";

export default function ContactPage() {
  const { lang } = useLang();
  const { data } = useContent("contact", lang);
  const { data: assets } = useContent("assets", "contact");

  const heroUrl = assets?.heroUrl || "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1400&q=80";

  if (!data) return <div className="h-screen" />;

  return (
    <div>
      <Hero imageUrl={heroUrl} title={data.heroTitle || ""} accent={data.heroAccent || ""} subtitle={data.heroSub || ""} />
      <section className="py-20 px-8">
        <div className="max-w-[900px] mx-auto">
          <p className="text-gold text-xs uppercase tracking-[2px] font-medium mb-2">{data.subtitle}</p>
          <h2 className="font-display text-3xl font-semibold text-navy mb-3">{data.title}</h2>
          <div className="w-[50px] h-[2px] bg-gold mb-8" />
          <p className="text-base leading-[1.85] mb-6">{data.text}</p>
          <div className="bg-white border border-[#e0ddd6] rounded-lg p-10 mt-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">✉</div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">{data.emailLabel}</p>
                <a href="mailto:Guillaume@gn-advisors.co.uk" className="text-navy font-medium hover:text-gold transition-colors">Guillaume@gn-advisors.co.uk</a>
              </div>
            </div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">✆</div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">{data.phoneLabel}</p>
                <a href="tel:+447492322292" className="text-navy font-medium hover:text-gold transition-colors">+44 7492 322 292</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-off-white flex items-center justify-center text-gold text-lg shrink-0">⌖</div>
              <div>
                <p className="text-[#8a8f99] text-xs mb-0.5">{data.locationLabel}</p>
                <p className="font-medium">{data.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
