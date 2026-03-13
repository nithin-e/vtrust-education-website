interface ProgressBarProps {
  current: number;
  accentColor: string;
  circleColor: string;
}

export default function ProgressBar({ current, accentColor, circleColor }: ProgressBarProps) {
  return (
    <div className="absolute bottom-0 left-0 w-full h-[3px] z-20" style={{ background: circleColor }}>
      <div
        key={`${current}-bar`}
        style={{
          height: "100%",
          background: accentColor,
          animation: "heroProgress 5.5s linear forwards",
        }}
      />
      <style>{`
        @keyframes heroProgress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </div>
  );
}