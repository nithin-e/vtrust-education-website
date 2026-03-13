interface SlideType {
  circleColor: string;
  accentColor: string;
}

interface CarouselControlsProps {
  current: number;
  total: number;
  slide: SlideType;
  onPrev: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
}

export default function CarouselControls({ current, total, slide, onPrev, onNext, onDotClick }: CarouselControlsProps) {
  return (
    <>
      {/* Left arrow */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-20 transition-all hover:scale-110"
        style={{
          background: "white",
          boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
          border: `1.5px solid ${slide.circleColor}`,
        }}
        aria-label="Previous slide"
      >
        <svg className="w-4 h-4" fill="none" stroke={slide.accentColor} strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Right arrow */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-20 transition-all hover:scale-110"
        style={{
          background: "white",
          boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
          border: `1.5px solid ${slide.circleColor}`,
        }}
        aria-label="Next slide"
      >
        <svg className="w-4 h-4" fill="none" stroke={slide.accentColor} strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            onClick={() => onDotClick(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: i === current ? "32px" : "8px",
              height: "8px",
              borderRadius: "4px",
              background: i === current ? slide.accentColor : slide.circleColor,
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "all 0.35s ease",
            }}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div
        className="absolute bottom-7 right-8 text-xs font-bold tracking-widest z-20"
        style={{ color: slide.accentColor, opacity: 0.45, fontFamily: "Georgia, serif" }}
      >
        {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </>
  );
}