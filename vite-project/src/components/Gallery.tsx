
const GALLERY_IMAGES = [
  { 
    id:1, 
    src:"https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80&fit=crop", 
    label:"Campus", 
    span:"col-span-2 row-span-2" 
  },
  { 
    id:2, 
    src:"https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=400&q=80&fit=crop", 
    label:"Laboratory" 
  },
  { 
    id:3, 
    src:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80&fit=crop", 
    label:"Eye Care" 
  },
  { 
    id:4, 
    src:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80&fit=crop", 
    label:"Clinical Training" 
  },
  { 
    id:5, 
    src:"https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80&fit=crop", 
    label:"Nursing" 
  },
  { 
    id:6, 
    src:"https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80&fit=crop", 
    label:"Graduation", 
    span:"col-span-2" 
  },
];


export default function Gallery() {
  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "#0f172a" }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span
              className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
            >
              Campus Life
            </span>
            <h2
              className="font-extrabold leading-tight"
              style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.8rem,3.5vw,2.6rem)", color: "white", letterSpacing: "-0.02em" }}
            >
              Life at <span style={{ color: "#60a5fa" }}>Vtrust</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 font-bold text-sm self-start md:self-auto"
            style={{ color: "#60a5fa" }}
          >
            View Full Gallery
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px]">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              className={`relative overflow-hidden rounded-2xl group ${img.span || ""}`}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(to top, rgba(15,23,42,0.8) 0%, transparent 60%)" }}
              >
                <span className="text-white font-bold text-sm">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}