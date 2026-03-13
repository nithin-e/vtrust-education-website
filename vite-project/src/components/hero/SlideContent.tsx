interface SlideStat {
  value: string | number;
  label: string;
}

interface SlideCTA {
  primary: string;
  secondary: string;
}

interface SlideType {
  badge: string;
  badgeBg: string;
  badgeText: string;
  headingLine1: string;
  headingLine2: string;
  headingAccent: string;
  accentColor: string;
  subheading: string;
  cta: SlideCTA;
  stats: SlideStat[];
  circleColor: string;
  image: string;
}

interface SlideContentProps {
  slide: SlideType;
  active: boolean;
}

export default function SlideContent({ slide, active }: SlideContentProps) {
  return (
    <div
      className="absolute inset-0 flex items-center"
      style={{
        opacity: active ? 1 : 0,
        transition: "opacity 0.6s ease",
        pointerEvents: active ? "auto" : "none",
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-8 md:px-16 flex flex-row items-center justify-between gap-8">

        {/* Left: text */}
        <div
          className="flex-1 flex flex-col"
          style={{
            transform: active ? "translateX(0)" : "translateX(-24px)",
            opacity: active ? 1 : 0,
            transition: "all 0.7s ease 0.1s",
          }}
        >
          <span
            className="inline-block self-start text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: slide.badgeBg, color: slide.badgeText }}
          >
            {slide.badge}
          </span>

          <h1
            className="font-extrabold leading-tight mb-4"
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.02em",
              color: "#0f172a",
            }}
          >
            {slide.headingLine1}
            <br />
            {slide.headingLine2}
            <br />
            <span style={{ color: slide.accentColor }}>{slide.headingAccent}</span>
          </h1>

          <p
            className="mb-8 leading-relaxed max-w-md"
            style={{ fontSize: "clamp(0.9rem, 1.3vw, 1rem)", color: "#475569" }}
          >
            {slide.subheading}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <button
              className="px-7 py-3 rounded-lg font-bold text-sm tracking-wide text-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: slide.accentColor }}
            >
              {slide.cta.primary}
            </button>
            <button
              className="px-7 py-3 rounded-lg font-bold text-sm tracking-wide transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "white",
                color: slide.accentColor,
                border: `2px solid ${slide.accentColor}33`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
              }}
            >
              {slide.cta.secondary}
            </button>
          </div>

          <div className="flex flex-wrap gap-6">
            {slide.stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span
                  className="font-extrabold leading-none"
                  style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
                    color: slide.accentColor,
                  }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs font-semibold tracking-widest uppercase mt-1"
                  style={{ color: "#94a3b8" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: image */}
        <div
          style={{
            transform: active ? "translateX(0) scale(1)" : "translateX(24px) scale(0.97)",
            opacity: active ? 1 : 0,
            transition: "all 0.7s ease 0.15s",
            flexShrink: 0,
          }}
        >
          {/* SlideImage is inlined here to keep prop drilling minimal */}
          <div
            className="relative flex items-center justify-center"
            style={{ width: "clamp(280px, 42vw, 500px)", height: "clamp(280px, 42vw, 500px)" }}
          >
            <div className="absolute rounded-full" style={{ inset: 0, border: `2px solid ${slide.circleColor}`, opacity: 0.6 }} />
            <div className="absolute rounded-full" style={{ inset: "8%", border: `2px solid ${slide.circleColor}`, opacity: 0.5 }} />
            <div className="absolute rounded-full" style={{ inset: "14%", background: slide.circleColor, opacity: 0.45 }} />
            <div className="absolute w-5 h-5 rounded-full" style={{ background: slide.accentColor, opacity: 0.3, top: "10%", right: "8%" }} />
            <div className="absolute w-3 h-3 rounded-full" style={{ background: slide.accentColor, opacity: 0.2, bottom: "14%", left: "6%" }} />
            <div className="absolute w-8 h-8 rounded-full" style={{ background: slide.circleColor, opacity: 0.5, bottom: "8%", right: "12%" }} />
            <img
              src={slide.image}
              alt=""
              className="relative z-10 object-cover object-top rounded-full"
              style={{ width: "74%", height: "74%", boxShadow: `0 20px 60px ${slide.accentColor}30` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}