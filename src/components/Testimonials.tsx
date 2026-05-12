"use client";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/data";

interface TestimonialCardProps {
  name: string;
  role: string;
  company: string;
  initial: string;
  quote: string;
  rating: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-brand-orange" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  name,
  role,
  company,
  initial,
  quote,
  rating,
}: TestimonialCardProps) {
  return (
    <figure className="bg-white rounded-2xl p-6 md:p-8 border border-brand-orange/10 flex flex-col gap-5 h-full shadow-sm">
      {/* Rating */}
      <StarRating rating={rating} />

      {/* Quote */}
      <blockquote className="flex-1">
        <p className="text-brand-dark text-sm md:text-base leading-relaxed font-body relative">
          <span className="font-display text-5xl text-brand-orange/20 absolute -top-3 -left-1" aria-hidden="true">
            &ldquo;
          </span>
          <span className="relative pl-3">{quote}</span>
        </p>
      </blockquote>

      {/* Author */}
      <figcaption className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div
          className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center flex-shrink-0"
          aria-hidden="true"
        >
          <span className="text-white font-bold text-sm">{initial}</span>
        </div>
        <div>
          <p className="font-semibold text-brand-dark text-sm">{name}</p>
          <p className="text-brand-muted text-xs">
            {role}
            {company && ` @ ${company}`}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCount = 3;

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

  const visibleTestimonials = TESTIMONIALS.slice(activeIndex, activeIndex + visibleCount);
  const totalPages = Math.ceil(TESTIMONIALS.length / visibleCount);
  const currentPage = Math.floor(activeIndex / visibleCount);

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-brand-dark"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-14 animate-on-scroll">
          <span className="inline-block text-brand-orange text-sm font-semibold uppercase tracking-widest mb-3">
            Social Proof
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            1,000+ Intelligent Homebuyers
            <br />
            <span className="text-brand-orange italic">Trust Us With Their Biggest Decision</span>
          </h2>
          <p className="text-white/60 text-base max-w-xl mx-auto font-body">
            Don&apos;t take our word for it — hear from people who&apos;ve bought their dream homes with Propsoch.
          </p>
        </div>

        {/* Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          aria-live="polite"
          aria-label="Testimonials"
        >
          {visibleTestimonials.map((t) => (
            <div key={t.name} className="animate-on-scroll">
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-10" role="group" aria-label="Testimonial pages">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i * visibleCount)}
              className={`h-2.5 rounded-full transition-all duration-200 ${
                i === currentPage
                  ? "bg-brand-orange w-6"
                  : "bg-white/30 hover:bg-white/60 w-2.5"
              }`}
              aria-label={`View testimonials page ${i + 1}`}
              aria-current={i === currentPage ? "true" : "false"}
            />
          ))}
        </div>

        {/* Bottom trust badge */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 animate-on-scroll">
          {[
            { value: "4.9/5", label: "Average Rating" },
            { value: "1,000+", label: "Happy Homebuyers" },
            { value: "200+", label: "Homes Closed" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-display text-2xl font-bold text-brand-orange">{item.value}</p>
              <p className="text-white/50 text-sm font-body">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
