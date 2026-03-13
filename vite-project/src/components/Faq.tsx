import { useState } from "react";

interface FaqItemType {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItemType[] = [
  {
    q: "What programs does Vtrust Group offer?",
    a: "We offer 13 programs across 4 disciplines — Optometry (BSc, MSc, Diploma), Healthcare (ANM Nursing, MLT, B.Voc MLT), Clinical Technology (Anaesthesia & OT Technology), and Management & Nutrition (Hospital Management, HR, Nutrition & Dietetics).",
  },
  {
    q: "Are Vtrust programs affiliated with recognized universities?",
    a: "Yes. Diploma programs are affiliated with NCVRT (National Council of Vocational and Research Training). Advanced programs are offered in association with Glocal University and the University of Mysore — a NAAC Five-Star accredited institution.",
  },
  {
    q: "Where are the Vtrust campuses located?",
    a: "We have campuses in Thamarassery, Koyilandy, Balussery, Vadakara, Calicut, and Mysore. Diploma courses are offered at Balussery and Koyilandy; UG and PG programs are available at our Calicut and Mysore campuses.",
  },
  {
    q: "Is there clinical exposure during the programs?",
    a: "Absolutely. All programs include practical training, clinical postings, and internships. Students receive hands-on exposure from qualified healthcare professionals and optometrists at real hospital and clinical settings.",
  },
  {
    q: "How do I apply for admission?",
    a: "You can apply online through our website by clicking the 'Apply Now' button, or visit any of our campus locations directly. Our admissions team will guide you through eligibility, documents required, and the enrollment process.",
  },
  {
    q: "Are scholarships available?",
    a: "Yes, Vtrust offers scholarships for eligible students based on merit and financial need. Click the 'Scholarship' link in the top navigation or contact our admissions team for details on current scholarship programs.",
  },
];

interface FaqItemProps {
  item: FaqItemType;
  open: boolean;
  onToggle: () => void;
}

function FaqItem({ item, open, onToggle }: FaqItemProps) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        border: open ? "1.5px solid #bfdbfe" : "1.5px solid #f1f5f9",
        background: open ? "#eff6ff" : "white",
        boxShadow: open ? "0 4px 20px rgba(24,72,200,0.08)" : "none",
      }}
    >
      <button
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        onClick={onToggle}
      >
        <span
          className="font-bold text-sm pr-4"
          style={{ color: open ? "#1848c8" : "#0f172a", fontFamily: "Georgia,serif", fontSize: "1rem" }}
        >
          {item.q}
        </span>
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
          style={{ background: open ? "#1848c8" : "#f1f5f9", transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <svg className="w-4 h-4" fill="none" stroke={open ? "white" : "#64748b"} strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>

      {open && (
        <div className="px-6 pb-5">
          <p className="text-sm leading-relaxed" style={{ color: "#475569", lineHeight: "1.8" }}>
            {item.a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full py-20 px-6 md:px-16" style={{ background: "white" }}>
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-start">

        {/* Left: heading */}
        <div className="w-full lg:w-2/5 flex-shrink-0 lg:sticky top-28">
          <span
            className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5"
            style={{ background: "#dbeafe", color: "#1e40af" }}
          >
            FAQ
          </span>
          <h2
            className="font-extrabold leading-tight mb-5"
            style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.8rem,3vw,2.4rem)", color: "#0f172a", letterSpacing: "-0.02em" }}
          >
            Frequently Asked <span style={{ color: "#1848c8" }}>Questions</span>
          </h2>
          <p className="leading-relaxed mb-8" style={{ color: "#64748b", lineHeight: "1.8" }}>
            Have more questions? Our admissions team is happy to help you choose the right program.
          </p>
          <a
            href="tel:+919072314474"
            className="inline-flex items-center gap-3 font-bold text-sm"
            style={{ color: "#1848c8" }}
          >
            <span className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#eff6ff", border: "1.5px solid #bfdbfe" }}>
              <svg className="w-4 h-4" fill="#1848c8" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
            </span>
            +91 9072 314474
          </a>
        </div>

        {/* Right: accordion */}
        <div className="w-full flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem
              key={i}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}