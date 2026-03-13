import { useState } from "react";

import CategoryFilter from "./Categoryfilter";
import CourseCard from "./Coursecard";
import { COURSES } from "./Coursesdata";


export default function CoursesSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount]     = useState(8);

  const filtered =
    activeCategory === "all"
      ? COURSES
      : COURSES.filter((c) => c.category === activeCategory);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat);
    setVisibleCount(8);
  }

  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "#f8fafc" }}>
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
            style={{ background: "#dbeafe", color: "#1e40af" }}
          >
            Our Programs
          </span>
          <h2
            className="font-extrabold leading-tight mb-4"
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
              color: "#0f172a",
              letterSpacing: "-0.02em",
            }}
          >
            13 Courses Across{" "}
            <span style={{ color: "#1848c8" }}>4 Disciplines</span>
          </h2>
          <p
            className="max-w-xl mx-auto leading-relaxed"
            style={{ color: "#64748b", fontSize: "1rem" }}
          >
            From optometry to hospital management — industry-focused programs
            designed to build real careers in healthcare.
          </p>
        </div>

        {/* Category filter tabs */}
        <CategoryFilter active={activeCategory} onChange={handleCategoryChange} />

        {/* Course grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visible.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* Load more */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount((v) => v + 4)}
              className="px-8 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "#1848c8",
                color: "white",
                boxShadow: "0 4px 20px rgba(24,72,200,0.3)",
              }}
            >
              Load More Courses ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* Stats bar */}
        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 rounded-2xl p-8"
          style={{ background: "linear-gradient(135deg, #1848c8 0%, #2563eb 100%)" }}
        >
          {[
            { value: "13+", label: "Total Courses" },
            { value: "4",   label: "Disciplines" },
            { value: "4",   label: "Campus Locations" },
            { value: "100%", label: "Clinical Exposure" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center text-center">
              <span
                className="font-extrabold leading-none text-white mb-1"
                style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
              >
                {stat.value}
              </span>
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.65)" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}