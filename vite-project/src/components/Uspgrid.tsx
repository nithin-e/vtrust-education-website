const USP_ITEMS = [
  { icon: "🎓", value: "13+", label: "Programs Offered", color: "#1848c8", bg: "#eff6ff" },
  { icon: "🏫", value: "6",   label: "Campus Locations", color: "#047857", bg: "#f0fdf4" },
  { icon: "⭐", value: "NAAC 5★", label: "University of Mysore", color: "#0e7490", bg: "#ecfeff" },
  { icon: "🏥", value: "2021", label: "Est. with Eye Hospital", color: "#6d28d9", bg: "#faf5ff" },
  { icon: "👨‍⚕️", value: "100%", label: "Clinical Exposure", color: "#b45309", bg: "#fffbeb" },
  { icon: "📜", value: "NCVRT", label: "Affiliated Diplomas", color: "#be185d", bg: "#fdf2f8" },
];

export default function UspGrid() {
  return (
    <section className="w-full py-14 px-6 md:px-16" style={{ background: "#0f172a" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {USP_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3"
                style={{ background: item.bg }}
              >
                {item.icon}
              </div>
              <span
                className="font-extrabold leading-none mb-1"
                style={{ fontFamily: "Georgia,serif", fontSize: "1.4rem", color: item.color }}
              >
                {item.value}
              </span>
              <span className="text-xs font-medium leading-snug" style={{ color: "rgba(255,255,255,0.55)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}