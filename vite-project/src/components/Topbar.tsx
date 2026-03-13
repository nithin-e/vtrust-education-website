import Logo from "./Logo";

function PhoneNumber() {
  return (
    <a
      href="tel:+919072314474"
      className="flex items-center gap-2 text-white font-semibold text-sm hover:text-yellow-300 transition-colors"
    >
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
      </svg>
      +91 9072 314474
    </a>
  );
}

function SearchButton() {
  return (
    <button className="flex items-center gap-1.5 text-white text-sm hover:text-yellow-300 transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>
      Search
    </button>
  );
}

function ScholarshipButton() {
  return (
    <button className="flex items-center gap-1.5 text-white text-sm hover:text-yellow-300 transition-colors">
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
      </svg>
      Scholarship
    </button>
  );
}

function ApplyNowButton() {
  return (
    <button className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-extrabold text-sm px-5 py-2 rounded-sm tracking-wide transition-colors shadow-md">
      APPLY NOW
    </button>
  );
}

export default function TopBar() {
  return (
    <div
      className="px-6 py-3 flex items-center justify-between"
      style={{
        background: "linear-gradient(135deg, #1a56db 0%, #3b82f6 50%, #7dd3fc 100%)",
      }}
    >
      <Logo />
      <div className="flex items-center gap-6">
        <PhoneNumber />
        <span className="text-blue-300 text-lg">|</span>
        <SearchButton />
        <ScholarshipButton />
        <ApplyNowButton />
      </div>
    </div>
  );
}