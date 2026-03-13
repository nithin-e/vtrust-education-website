import { CATEGORIES } from "./Coursesdata";

interface CategoryType {
  id: string;
  label: string;
  icon: string;
  accentColor: string;
  lightBg: string;
  borderColor: string;
}

interface CategoryFilterProps {
  active: string;
  onChange: (id: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10">
      {/* All tab */}
      <button
        onClick={() => onChange("all")}
        className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
        style={
          active === "all"
            ? { background: "#0f172a", color: "white", boxShadow: "0 4px 12px rgba(0,0,0,0.18)" }
            : { background: "white", color: "#64748b", border: "1.5px solid #e2e8f0" }
        }
      >
        All Courses <span className="ml-1 opacity-70">13</span>
      </button>

      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200"
          style={
            active === cat.id
              ? { background: cat.accentColor, color: "white", boxShadow: `0 4px 12px ${cat.accentColor}44` }
              : { background: "white", color: "#64748b", border: "1.5px solid #e2e8f0" }
          }
        >
          {cat.icon} {cat.label.split(" ")[0]}
        </button>
      ))}
    </div>
  );
}