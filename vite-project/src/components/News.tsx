const NEWS_ITEMS = [
  {
    id:1,
    tag: "Milestone",
    tagColor: "#1848c8",
    tagBg: "#dbeafe",
    date: "January 2025",
    title: "Vtrust Mysore Study Centre Affiliated with University of Mysore",
    excerpt: "A landmark achievement — our Mysore campus is now affiliated with the prestigious University of Mysore, Kerala's first NAAC Five-Star University, offering UGC-approved BSc and MSc Optometry.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&q=80&fit=crop",
  },
  {
    id:2,
    tag: "Programs",
    tagColor: "#047857",
    tagBg: "#d1fae5",
    date: "September 2024",
    title: "New Skill-Development Programs Launched Under Glocal University",
    excerpt: "Vtrust expanded its academic portfolio in 2024 by introducing a variety of skill-development and management programs in association with Glocal University.",
    image: "https://images.unsplash.com/photo-1462536943532-57a629f6cc60?w=500&q=80&fit=crop",
  },
  {
    id:3,
    tag: "Event",
    tagColor: "#6d28d9",
    tagBg: "#ede9fe",
    date: "March 2025",
    title: "Annual Healthcare Career Fair — 50+ Recruiters On Campus",
    excerpt: "Vtrust hosted its annual career fair with over 50 healthcare recruiters from hospitals, diagnostic labs, and eye clinics across Kerala and Karnataka.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80&fit=crop",
  },
];

export default function News() {
  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
              style={{ background: "#dbeafe", color: "#1e40af" }}
            >
              Latest News
            </span>
            <h2
              className="font-extrabold leading-tight"
              style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "#0f172a", letterSpacing: "-0.02em" }}
            >
              News & <span style={{ color: "#1848c8" }}>Updates</span>
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-bold text-sm self-start" style={{ color: "#1848c8" }}>
            View All News
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
              style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}
            >
              <div className="overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full"
                    style={{ background: item.tagBg, color: item.tagColor }}
                  >
                    {item.tag}
                  </span>
                  <span className="text-xs" style={{ color: "#94a3b8" }}>{item.date}</span>
                </div>
                <h3
                  className="font-extrabold mb-3 leading-snug"
                  style={{ fontFamily: "Georgia,serif", fontSize: "1.05rem", color: "#0f172a" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748b" }}>{item.excerpt}</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 font-bold text-sm transition-all hover:gap-2.5"
                  style={{ color: item.tagColor }}
                >
                  Read More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}