"use client";

interface HeroProps {
  imageUrl: string;
  title: string;
  accent: string;
  subtitle: string;
}

export default function Hero({ imageUrl, title, accent, subtitle }: HeroProps) {
  return (
    <section className="relative h-[55vh] min-h-[400px] flex items-center justify-center text-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 max-w-[750px] px-8">
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-white leading-tight mb-4">
          {title} <span className="text-gold">{accent}</span>
        </h1>
        <div className="w-[60px] h-[2px] bg-gold mx-auto my-5" />
        <p className="text-white/70 text-lg font-light max-w-[550px] mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
