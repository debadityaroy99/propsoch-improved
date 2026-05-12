"use client";
import { useEffect } from "react";
import { FEATURES } from "@/lib/data";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  tag: string;
  index: number;
}

function FeatureCard({ icon, title, description, tag, index }: FeatureCardProps) {
  return (
    <article
      className={`animate-on-scroll delay-${(index % 3) * 100 + 100} group bg-white rounded-2xl p-6 md:p-8 border border-brand-orange/10 hover:border-brand-orange/30 hover:shadow-lg hover:shadow-brand-orange/5 transition-all duration-300 flex flex-col`}
      aria-label={`Feature: ${title}`}
    >
      {/* Icon + Tag */}
      <div className="flex items-start justify-between mb-5">
        <div className="w-12 h-12 rounded-xl bg-brand-light flex items-center justify-center text-2xl">
          <span role="img" aria-hidden="true">{icon}</span>
        </div>
        <span className="text-xs font-semibold text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
          {tag}
        </span>
      </div>

      {/* Content */}
      <h3 className="font-display text-lg font-bold text-brand-dark mb-3 group-hover:text-brand-orange transition-colors">
        {title}
      </h3>
      <p className="text-brand-muted text-sm leading-relaxed font-body flex-1">
        {description}
      </p>

      {/* Learn more arrow */}
      <div className="mt-5 pt-5 border-t border-gray-100">
        <span className="inline-flex items-center gap-1 text-brand-orange text-sm font-semibold group-hover:gap-2 transition-all duration-200">
          Learn more
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </article>
  );
}

export default function Features() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      className="py-20 md:py-28 bg-white"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="animate-on-scroll">
            <span className="inline-block text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
              Our Services
            </span>
            <h2
              id="features-heading"
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark"
            >
              Everything You Need to
              <br />
              <span className="text-brand-orange italic">Buy Smart</span>
            </h2>
          </div>
          <p className="animate-on-scroll md:max-w-xs text-brand-muted text-sm md:text-base font-body leading-relaxed">
            From your first search to the final handshake — we are with you at every step.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
