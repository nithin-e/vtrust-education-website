export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* SVG Logo Mark */}
      <div className="w-14 h-14 flex-shrink-0">
        <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer V shape */}
          <polygon points="5,5 30,55 55,5 45,5 30,38 15,5" fill="white" opacity="0.9" />
          {/* Inner green cross accent */}
          <circle cx="30" cy="18" r="10" fill="#22c55e" opacity="0.85" />
          <rect x="27" y="13" width="6" height="10" rx="1" fill="white" />
          <rect x="25" y="15" width="10" height="6" rx="1" fill="white" />
          {/* Person icon inside circle */}
          <circle cx="30" cy="15" r="3" fill="#16a34a" />
          <path d="M25 22 Q30 19 35 22" stroke="#16a34a" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      {/* Text */}
      <div>
        <h1 className="text-white font-extrabold text-2xl leading-tight tracking-wide" style={{ fontFamily: "'Georgia', serif" }}>
          Vtrust Group of Educational Institutions
        </h1>
        <p className="text-blue-200 text-xs italic font-light mt-0.5" style={{ fontFamily: "'Georgia', serif" }}>
          Excellence in Healthcare & Optometry Education
        </p>
      </div>
    </div>
  );
}