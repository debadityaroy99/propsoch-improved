"use client";
import { useEffect } from "react";
import { HOW_IT_WORKS_STEPS } from "@/lib/data";

export default function HowItWorks() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      className="py-20 md:py-28 bg-brand-cream"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="inline-block text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
            The Process
          </span>
          <h2
            id="how-it-works-heading"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mb-4"
          >
            Your Journey to the
            <span className="text-brand-orange italic"> Right Home</span>
          </h2>
          <p className="text-brand-muted text-base md:text-lg max-w-xl mx-auto font-body">
            Four simple steps. One dedicated advisor. Zero spam calls.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop only) */}
          <div
            className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {HOW_IT_WORKS_STEPS.map((step, i) => (
              <div
                key={step.step}
                className={`animate-on-scroll delay-${(i + 1) * 100} flex flex-col items-start md:items-center text-left md:text-center`}
              >
                {/* Step number bubble */}
                <div className="relative mb-6">
                  <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center shadow-lg shadow-brand-orange/30">
                    <span className="font-display font-bold text-white text-sm">{step.step}</span>
                  </div>
                  {i < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div
                      className="md:hidden absolute top-6 left-12 w-8 h-0.5 bg-brand-orange/30"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-brand-dark mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed font-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center animate-on-scroll">
          <a
            href="#features"
            className="inline-flex items-center gap-2 bg-brand-dark text-white font-semibold px-8 py-4 rounded-full hover:bg-brand-orange transition-colors"
            aria-label="Explore all Propsoch services"
          >
            Explore Our Services
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
