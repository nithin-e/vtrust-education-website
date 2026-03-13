import WHY_ITEMS from "./Whydata";
import WhyRow from "./Whyrow";

function SectionHeader() {
  return (
    <div className="text-center mb-20">
      <span
        className="inline-block text-xs font-bold tracking-[0.22em] uppercase px-4 py-1.5 rounded-full mb-5"
        style={{ background: "#dbeafe", color: "#1e40af" }}
      >
        Why Choose Us
      </span>
      <h2
        className="font-extrabold leading-tight mb-5"
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
          color: "#0f172a",
          letterSpacing: "-0.02em",
        }}
      >
        Why Choose{" "}
        <span style={{ color: "#1848c8" }}>Vtrust Group?</span>
      </h2>
      <p
        className="max-w-2xl mx-auto leading-relaxed"
        style={{ color: "#64748b", fontSize: "1rem" }}
      >
        From industry-connected training to recognized affiliations — here's what makes
        Vtrust the preferred choice for healthcare education in Kerala.
      </p>
    </div>
  );
}

function CtaBanner() {
  return (
    <div
      className="mt-6 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #0f2878 0%, #1848c8 55%, #2563eb 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute w-64 h-64 rounded-full opacity-10 -top-16 -right-16"
        style={{ background: "white" }} />
      <div className="absolute w-40 h-40 rounded-full opacity-5 bottom-0 left-24"
        style={{ background: "white" }} />

      <div className="relative z-10">
        <h3
          className="font-extrabold text-white mb-2 leading-tight"
          style={{ fontFamily: "Georgia, serif", fontSize: "clamp(1.3rem, 2.5vw, 2rem)" }}
        >
          Ready to start your healthcare career?
        </h3>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.95rem" }}>
          Join hundreds of students already building their future at Vtrust.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 flex-shrink-0 relative z-10">
        <button
          className="px-7 py-3 rounded-full font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: "#facc15", color: "#1e3a8a" }}
        >
          Apply Now
        </button>
        <button
          className="px-7 py-3 rounded-full font-bold text-sm text-white transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ border: "2px solid rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.1)" }}
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader />

        {/* Alternating rows */}
        <div>
          {WHY_ITEMS.map((item, i) => (
            <WhyRow key={item.id} item={item} index={i} />
          ))}
        </div>

        <CtaBanner />
      </div>
    </section>
  );
}