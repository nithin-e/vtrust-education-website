import { useState } from "react";
import TESTIMONIALS from "./Testimonialsdata";

interface StarRatingProps {
  count: number;
}

function StarRating({ count }: StarRatingProps) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4" fill="#facc15" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

interface Testimonial {
  id: number;
  name: string;
  course: string;
  year: string;
  avatar: string;
  text: string;
  rating: number;
}

interface TestimonialCardProps {
  t: Testimonial;
  active: boolean;
}

function TestimonialCard({ t, active }: TestimonialCardProps) {
  return (
    <div
      className="flex-shrink-0 w-full transition-all duration-500"
      style={{ opacity: active ? 1 : 0.3, transform: active ? "scale(1)" : "scale(0.95)" }}
    >
      <div
        className="rounded-3xl p-8 md:p-10 mx-auto max-w-2xl"
        style={{ background: "white", boxShadow: "0 8px 48px rgba(0,0,0,0.1)", border: "1px solid #f1f5f9" }}
      >
        {/* Quote mark */}
        <div className="text-6xl leading-none mb-4 font-serif" style={{ color: "#dbeafe" }}>"</div>

        <p className="leading-relaxed mb-8 text-base" style={{ color: "#475569", lineHeight: "1.85" }}>
          {t.text}
        </p>

        <div className="flex items-center gap-4">
          <img
            src={t.avatar}
            alt={t.name}
            className="w-14 h-14 rounded-full object-cover"
            style={{ border: "3px solid #dbeafe" }}
          />
          <div className="flex-1">
            <p className="font-bold text-sm" style={{ color: "#0f172a" }}>{t.name}</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>{t.course} · {t.year}</p>
          </div>
          <StarRating count={t.rating} />
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section
      className="w-full py-20 px-6 md:px-16 overflow-hidden"
      style={{ background: "linear-gradient(135deg,#eff6ff 0%,#f8fafc 50%,#f0fdf4 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: "#dbeafe", color: "#1e40af" }}
          >
            Student Stories
          </span>
          <h2
            className="font-extrabold leading-tight mb-4"
            style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#0f172a", letterSpacing: "-0.02em" }}
          >
            What Our Students <span style={{ color: "#1848c8" }}>Say</span>
          </h2>
          <p style={{ color: "#64748b" }}>Real stories from real students who built their careers at Vtrust.</p>
        </div>

        {/* Cards */}
        <div className="relative">
          {TESTIMONIALS.map((t: Testimonial, i: number) => (
            <div
              key={t.id}
              className="transition-all duration-500"
              style={{ display: i === current ? "block" : "none" }}
            >
              <TestimonialCard t={t} active={true} />
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={() => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "white", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", border: "1.5px solid #bfdbfe" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="#1848c8" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_: Testimonial, i: number) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? "28px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === current ? "#1848c8" : "#bfdbfe",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.3s ease",
                }}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrent((c) => (c + 1) % TESTIMONIALS.length)}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "white", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", border: "1.5px solid #bfdbfe" }}
          >
            <svg className="w-4 h-4" fill="none" stroke="#1848c8" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Rating summary */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => (
              <svg key={i} className="w-5 h-5" fill="#facc15" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="font-bold text-sm" style={{ color: "#0f172a" }}>5.0</span>
          <span className="text-sm" style={{ color: "#94a3b8" }}>from 200+ students</span>
        </div>
      </div>
    </section>
  );
}