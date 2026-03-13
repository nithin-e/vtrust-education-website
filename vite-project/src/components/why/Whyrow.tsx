interface WhyRowItemType {
  id: number;
  icon: string;
  title: string;
  description: string;
  accentColor: string;
  lightBg: string;
  borderColor: string;
  tag: string;
  image: string;
}

interface WhyRowProps {
  item: WhyRowItemType;
  index: number;
}

export default function WhyRow({ item, index }: WhyRowProps) {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12 py-16`}
      style={{
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      {/* ── Image side ── */}
      <div className="relative w-full md:w-1/2 flex-shrink-0">
        {/* Decorative background blob */}
        <div
          className="absolute rounded-3xl"
          style={{
            inset: isEven ? "-16px -16px 16px 16px" : "-16px 16px 16px -16px",
            background: item.lightBg,
            zIndex: 0,
          }}
        />

        {/* Image */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            zIndex: 1,
            boxShadow: `0 24px 64px ${item.accentColor}22`,
            aspectRatio: "4/3",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />

          {/* Tag badge on image */}
          <div
            className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
            }}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-xs font-bold tracking-wide" style={{ color: item.accentColor }}>
              {item.tag}
            </span>
          </div>
        </div>

        {/* Step number watermark */}
        <div
          className="absolute font-extrabold select-none pointer-events-none"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "9rem",
            color: item.lightBg,
            lineHeight: 1,
            zIndex: 0,
            bottom: isEven ? "-24px" : "-24px",
            right: isEven ? "-12px" : "auto",
            left: isEven ? "auto" : "-12px",
            filter: `drop-shadow(0 0 1px ${item.borderColor})`,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* ── Text side ── */}
      <div className={`w-full md:w-1/2 flex flex-col ${isEven ? "md:pl-4" : "md:pr-4"}`}>
        {/* Accent line + tag */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="h-1 w-10 rounded-full"
            style={{ background: item.accentColor }}
          />
          <span
            className="text-xs font-bold tracking-[0.18em] uppercase"
            style={{ color: item.accentColor }}
          >
            {item.tag}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-extrabold leading-tight mb-5"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
            color: "#0f172a",
            letterSpacing: "-0.02em",
          }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className="leading-relaxed mb-8"
          style={{ color: "#64748b", fontSize: "1rem", lineHeight: "1.8" }}
        >
          {item.description}
        </p>

        {/* Learn more link */}
        <a
          href="#"
          className="inline-flex items-center gap-2 font-bold text-sm group w-fit"
          style={{ color: item.accentColor }}
        >
          <span
            className="px-5 py-2.5 rounded-full transition-all duration-200 group-hover:gap-3"
            style={{
              background: item.lightBg,
              border: `1.5px solid ${item.borderColor}`,
            }}
          >
            Learn More
          </span>
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 group-hover:translate-x-1"
            style={{ background: item.accentColor }}
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="white" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}