import { CATEGORIES } from "./Coursesdata";

interface CategoryType {
  id: string;
  label: string;
  icon: string;
  accentColor: string;
  lightBg: string;
  borderColor: string;
}

interface CourseType {
  id: number;
  category: string;
  title: string;
  badge: string;
  description: string;
  duration: string;
  image: string;
}

interface CourseCardProps {
  course: CourseType;
}

export default function CourseCard({ course }: CourseCardProps) {
  const cat = CATEGORIES.find((c) => c.id === course.category) as CategoryType;

  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: `1px solid ${cat.borderColor}` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "190px" }}>
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Duration pill */}
        <span
          className="absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: "rgba(255,255,255,0.92)", color: cat.accentColor, border: `1px solid ${cat.borderColor}` }}
        >
          {course.duration}
        </span>
        {/* Badge pill */}
        <span
          className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full text-white"
          style={{ background: cat.accentColor }}
        >
          {course.badge}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category tag */}
        <span
          className="inline-block self-start text-xs font-semibold tracking-wider uppercase mb-2 px-2 py-0.5 rounded"
          style={{ background: cat.lightBg, color: cat.accentColor }}
        >
          {cat.icon} {cat.label}
        </span>

        <h3
          className="font-extrabold mb-2 leading-snug"
          style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "#0f172a" }}
        >
          {course.title}
        </h3>

        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "#64748b" }}>
          {course.description}
        </p>

        {/* Read more button */}
        <button
          className="flex items-center gap-2 self-start font-bold text-sm transition-all duration-200 hover:gap-3"
          style={{ color: cat.accentColor }}
        >
          Read More
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}