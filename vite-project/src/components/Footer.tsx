const QUICK_LINKS = ["Home","About Us","Courses","Campus","Affiliations","Gallery","Contact Us","Scholarship"];
const COURSES_LIST = ["BSc Optometry","MSc Optometry","Diploma in Optometry","ANM Nursing","B.Voc MLT","B.Voc Hospital Management","B.Voc Anaesthesia Technology","Diploma in HR Management"];
const CAMPUSES = [
  { name:"Thamarassery", address:"Near Old Bus Stand, Vezhupur Road, Kerala 673573", phone:"+91 9072 314474" },
  { name:"Koyilandy", address:"Main Road, Koyilandy, Kerala 673305", phone:"+91 7902 666631" },
  { name:"Balussery", address:"Near Bus Stand, Main Road, Kerala 673612", phone:"+91 9072 201050" },
  { name:"Vadakara", address:"Opp. New Bus Stand, Vadakara 673101", phone:"+91 9447 699020" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0f172a", color: "rgba(255,255,255,0.7)" }}>
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
                <polygon points="5,5 30,52 55,5 46,5 30,36 14,5" fill="#1d4ed8"/>
                <circle cx="30" cy="20" r="11" fill="#22c55e"/>
                <rect x="27.5" y="14" width="5" height="12" rx="1.5" fill="white"/>
                <rect x="24" y="17" width="12" height="5" rx="1.5" fill="white"/>
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-snug" style={{ fontFamily:"Georgia,serif" }}>
                Vtrust Group
              </p>
              <p className="text-xs" style={{ color:"rgba(255,255,255,0.45)" }}>
                Educational Institutions
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed mb-6" style={{ color:"rgba(255,255,255,0.55)", lineHeight:"1.8" }}>
            Excellence in Healthcare & Optometry Education since 2021. Shaping skilled professionals across Kerala and beyond.
          </p>
          {/* Social icons */}
          <div className="flex gap-3">
            {["f","in","▶","📷"].map((s,i) => (
              <a key={i} href="#"
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all hover:scale-110"
                style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", color:"rgba(255,255,255,0.7)" }}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm tracking-wide">Quick Links</h4>
          <ul className="flex flex-col gap-2.5">
            {QUICK_LINKS.map(l => (
              <li key={l}>
                <a href="#" className="text-sm transition-colors hover:text-white flex items-center gap-2"
                  style={{ color:"rgba(255,255,255,0.55)" }}>
                  <span style={{ color:"#3b82f6" }}>›</span> {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm tracking-wide">Our Courses</h4>
          <ul className="flex flex-col gap-2.5">
            {COURSES_LIST.map(c => (
              <li key={c}>
                <a href="#" className="text-sm transition-colors hover:text-white flex items-center gap-2"
                  style={{ color:"rgba(255,255,255,0.55)" }}>
                  <span style={{ color:"#22c55e" }}>›</span> {c}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Campuses */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm tracking-wide">Our Campuses</h4>
          <div className="flex flex-col gap-5">
            {CAMPUSES.map(c => (
              <div key={c.name}>
                <p className="text-white text-xs font-bold mb-0.5">{c.name}</p>
                <p className="text-xs mb-1" style={{ color:"rgba(255,255,255,0.45)", lineHeight:"1.6" }}>{c.address}</p>
                <a href={`tel:${c.phone}`} className="text-xs font-semibold transition-colors hover:text-white"
                  style={{ color:"#60a5fa" }}>
                  {c.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter bar */}
      <div
        className="border-y px-6 md:px-16 py-8"
        style={{ borderColor:"rgba(255,255,255,0.08)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold mb-1">Sign up for latest updates</p>
            <p className="text-xs" style={{ color:"rgba(255,255,255,0.45)" }}>Admissions, scholarships, events — straight to your inbox.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 px-4 py-2.5 rounded-full text-sm outline-none"
              style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)", color:"white" }}
            />
            <button
              className="px-5 py-2.5 rounded-full font-bold text-sm text-white flex-shrink-0"
              style={{ background:"#1848c8" }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-16 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs" style={{ color:"rgba(255,255,255,0.35)" }}>
          <p>© {new Date().getFullYear()} Vtrust Group of Educational Institutions. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy","Terms of Use","Sitemap"].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}