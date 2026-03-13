import { useState } from "react";

const ALL_LINKS = [
  "HOME", "ABOUT US", "COURSES", "FACILITIES", "CAMPUS", "AFFILIATIONS", "CONTACT US",
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="text-white p-2 focus:outline-none"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 bg-blue-800 z-50 shadow-xl">
          {ALL_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="block px-6 py-3 text-white font-semibold text-sm border-b border-blue-700 hover:bg-blue-600 transition-colors"
            >
              {link}
            </a>
          ))}
          <div className="px-6 py-4">
            <a href="tel:+919072314474" className="block text-blue-200 text-sm mb-2">
              📞 +91 9072 314474
            </a>
            <button className="w-full bg-yellow-400 text-blue-900 font-extrabold py-2 rounded-sm text-sm tracking-wide">
              APPLY NOW
            </button>
          </div>
        </div>
      )}
    </div>
  );
}