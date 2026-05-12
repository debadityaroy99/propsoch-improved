"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HERO } from "@/lib/data";

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-brand-dark pt-16"
      aria-label="Hero section"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FF6D33 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Warm gradient blob */}
      <div
        className="absolute top-0 right-0 w-96 h-96 md:w-[600px] md:h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #FF6D33 0%, #FF9A6C 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 md:w-80 md:h-80 rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #FF6D33 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20 md:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className="animate-on-scroll inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 text-brand-orange text-xs font-semibold px-4 py-2 rounded-full mb-8"
            aria-label={HERO.badge}
          >
            <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" aria-hidden="true" />
            {HERO.badge}
          </div>

          {/* Headline */}
          <h1 className="animate-on-scroll delay-100 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-6">
            {HERO.headline}{" "}
            <span className="text-brand-orange italic">{HERO.headlineAccent}</span>
          </h1>

          {/* Subtext */}
          <p className="animate-on-scroll delay-200 text-base md:text-lg lg:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed font-body">
            {HERO.subtext}
          </p>

          {/* CTAs */}
          <div className="animate-on-scroll delay-300 flex flex-col sm:flex-row gap-4 mb-16">
            <Link
              href={HERO.ctaPrimary.href}
              className="inline-flex items-center justify-center bg-brand-orange text-white font-semibold text-base px-8 py-4 rounded-full hover:bg-orange-600 transition-colors shadow-lg shadow-brand-orange/25"
              aria-label="Get started with Propsoch for free"
            >
              {HERO.ctaPrimary.label}
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href={HERO.ctaSecondary.href}
              className="inline-flex items-center justify-center border border-white/20 text-white font-semibold text-base px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
              aria-label="See how Propsoch works"
            >
              <svg
                className="mr-2 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              {HERO.ctaSecondary.label}
            </Link>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="animate-on-scroll delay-400 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
            aria-label="Key statistics"
          >
            {HERO.stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-brand-orange/40 pl-4">
                <p className="font-display text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-white/50 mt-1 font-body">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path d="M0 80H1440V40C1200 0 960 80 720 40C480 0 240 80 0 40V80Z" fill="#FBF7F0" />
        </svg>
      </div>
    </section>
  );
}
