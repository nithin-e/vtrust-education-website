export default function AboutUs() {
  const milestones = [
    { year: "2021", text: "Founded at Balussery, Kozhikode under Vtrust Eye Hospital" },
    { year: "2024", text: "Expanded with skill-development programs under Glocal University" },
    { year: "2025", text: "Mysore Study Centre affiliated with University of Mysore (NAAC 5★)" },
  ];

  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">

        {/* Left: image collage */}
        <div className="relative w-full lg:w-1/2 flex-shrink-0">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80&fit=crop"
              alt="campus" className="rounded-2xl w-full h-52 object-cover col-span-2" />
            <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80&fit=crop"
              alt="lab" className="rounded-2xl w-full h-40 object-cover" />
            <img src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&fit=crop"
              alt="students" className="rounded-2xl w-full h-40 object-cover" />
          </div>
          {/* Floating badge */}
          <div
            className="absolute -bottom-5 -right-5 flex flex-col items-center justify-center w-28 h-28 rounded-full shadow-xl"
            style={{ background: "linear-gradient(135deg,#1848c8,#2563eb)" }}
          >
            <span className="text-white font-extrabold text-2xl" style={{ fontFamily: "Georgia,serif" }}>Est.</span>
            <span className="text-yellow-300 font-extrabold text-xl" style={{ fontFamily: "Georgia,serif" }}>2021</span>
          </div>
        </div>

        {/* Right: text */}
        <div className="w-full lg:w-1/2">
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: "#dbeafe", color: "#1e40af" }}
          >
            About Vtrust
          </span>
          <h2
            className="font-extrabold leading-tight mb-5"
            style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.6rem,3vw,2.4rem)", color: "#0f172a", letterSpacing: "-0.02em" }}
          >
            Shaping the Future of <span style={{ color: "#1848c8" }}>Healthcare Education</span>
          </h2>
          <p className="leading-relaxed mb-8" style={{ color: "#64748b", fontSize: "1rem", lineHeight: "1.8" }}>
            Vtrust Group of Educational Institutions began its journey in 2021 at Balussery, Kozhikode,
            under the guidance of Vtrust Eye Hospital. Since then, we've grown into a leading provider
            of healthcare, optometry, and management education in Kerala — offering diploma, undergraduate,
            and postgraduate programs that shape skilled professionals for the healthcare industry.
          </p>

          {/* Milestones */}
          <div className="flex flex-col gap-4 mb-8">
            {milestones.map((m) => (
              <div key={m.year} className="flex items-start gap-4">
                <span
                  className="flex-shrink-0 w-14 h-8 rounded-full flex items-center justify-center text-xs font-extrabold text-white"
                  style={{ background: "#1848c8" }}
                >
                  {m.year}
                </span>
                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{m.text}</p>
              </div>
            ))}
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-3 font-bold text-sm"
            style={{ color: "#1848c8" }}
          >
            <span className="px-5 py-2.5 rounded-full" style={{ background: "#eff6ff", border: "1.5px solid #bfdbfe" }}>
              Learn More About Us
            </span>
            <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#1848c8" }}>
              <svg className="w-4 h-4" fill="none" stroke="white" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}