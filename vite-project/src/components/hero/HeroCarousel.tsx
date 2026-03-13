import { useState, useEffect, useCallback } from "react";
import SLIDES from "./slidesData";
import SlideContent from "./SlideContent";
import CarouselControls from "./CarouselControls";
import ProgressBar from "./ProgressBar";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused]   = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % SLIDES.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next, paused]);

  const slide = SLIDES[current];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        minHeight: "560px",
        height: "88vh",
        maxHeight: "820px",
        background: slide.bg,
        transition: "background 0.7s ease",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* All slides stacked */}
      <div className="relative h-full">
        {SLIDES.map((s, i) => (
          <SlideContent key={s.id} slide={s} active={i === current} />
        ))}
      </div>

      <CarouselControls
        current={current}
        total={SLIDES.length}
        slide={slide}
        onPrev={prev}
        onNext={next}
        onDotClick={setCurrent}
      />

      {!paused && (
        <ProgressBar
          current={current}
          accentColor={slide.accentColor}
          circleColor={slide.circleColor}
        />
      )}
    </section>
  );
}