const CATEGORIES = [
  {
    id: "optometry",
    label: "Optometry Courses",
    icon: "🎓",
    accentColor: "#1848c8",
    lightBg: "#eff6ff",
    borderColor: "#bfdbfe",
  },
  {
    id: "healthcare",
    label: "Healthcare & Allied Health",
    icon: "🏥",
    accentColor: "#047857",
    lightBg: "#f0fdf4",
    borderColor: "#a7f3d0",
  },
  {
    id: "clinical",
    label: "Operation Theatre & Clinical",
    icon: "⚕️",
    accentColor: "#b45309",
    lightBg: "#fffbeb",
    borderColor: "#fde68a",
  },
  {
    id: "management",
    label: "Nutrition & Management",
    icon: "🥗",
    accentColor: "#6d28d9",
    lightBg: "#faf5ff",
    borderColor: "#ddd6fe",
  },
];

const COURSES = [
  // ── Optometry ──────────────────────────────────────────────
  {
    id: 1,
    category: "optometry",
    title: "BSc Optometry",
    badge: "Undergraduate",
    description:
      "A comprehensive undergraduate program focusing on eye examination, vision testing, lens prescribing, and clinical practice. University of Mysore affiliated.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&q=80&fit=crop",
  },
  {
    id: 2,
    category: "optometry",
    title: "MSc Optometry",
    badge: "Postgraduate",
    description:
      "Advanced postgraduate program for clinical training, research, and specialization in optometry. UGC approved courses offered at our Mysore campus.",
    duration: "2 Years",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80&fit=crop",
  },
  {
    id: 3,
    category: "optometry",
    title: "Diploma in Optometry",
    badge: "Diploma",
    description:
      "Foundation program to start a career in eye care. Covers basic optometric procedures, refraction, and patient care. NCVRT affiliated.",
    duration: "1 Year",
    image: "https://images.unsplash.com/photo-1614644147798-f8c0fc9da7f6?w=500&q=80&fit=crop",
  },
  {
    id: 4,
    category: "optometry",
    title: "Diploma in Optical Technician",
    badge: "Diploma",
    description:
      "Training in lenses, frames, optical dispensing, and hands-on optical shop practice. Ideal for students entering the optical retail industry.",
    duration: "1 Year",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80&fit=crop",
  },

  // ── Healthcare ─────────────────────────────────────────────
  {
    id: 5,
    category: "healthcare",
    title: "Diploma in MLT",
    badge: "Diploma",
    description:
      "Trains students in laboratory diagnostics including microbiology, biochemistry, hematology, and pathology. Industry-ready learning.",
    duration: "1 Year",
    image: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?w=500&q=80&fit=crop",
  },
  {
    id: 6,
    category: "healthcare",
    title: "B.Voc in Medical Lab Technology",
    badge: "B.Voc",
    description:
      "Practical training in lab diagnostics with advanced laboratory facilities. Prepares students for hospitals, clinics, and diagnostic centers.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&q=80&fit=crop",
  },
  {
    id: 7,
    category: "healthcare",
    title: "Diploma in Nursing (ANM)",
    badge: "Diploma",
    description:
      "Strong nursing fundamentals, patient-care techniques, and clinical experience. Prepares students for various healthcare settings.",
    duration: "2 Years",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=500&q=80&fit=crop",
  },

  // ── Clinical Technology ────────────────────────────────────
  {
    id: 8,
    category: "clinical",
    title: "B.Voc in Anaesthesia Technology",
    badge: "B.Voc",
    description:
      "Trains students to assist anaesthesiologists during surgical procedures, including patient monitoring and OT preparation.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=500&q=80&fit=crop",
  },
  {
    id: 9,
    category: "clinical",
    title: "B.Voc in Operation Theatre Technology",
    badge: "B.Voc",
    description:
      "Hands-on OT training, sterilization techniques, and surgical assistance skills. Real-time clinical learning for surgery support roles.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&q=80&fit=crop",
  },

  // ── Management & Nutrition ─────────────────────────────────
  {
    id: 10,
    category: "management",
    title: "B.Voc in Nutrition & Dietetics",
    badge: "B.Voc",
    description:
      "Emphasizes food science, clinical nutrition, and diet planning for health and wellness. Combines theory with practical nutrition counseling.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500&q=80&fit=crop",
  },
  {
    id: 11,
    category: "management",
    title: "B.Voc in Hospital Management",
    badge: "B.Voc",
    description:
      "Hospital operations, healthcare management, leadership, and patient service systems. Expert faculty and practical case-based training.",
    duration: "3 Years",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80&fit=crop",
  },
  {
    id: 12,
    category: "management",
    title: "Diploma in Hospital Management",
    badge: "Diploma",
    description:
      "Covers health ethics, hospital administration, and organizational skills. Ideal for students targeting administrative positions in healthcare.",
    duration: "1 Year",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=500&q=80&fit=crop",
  },
  {
    id: 13,
    category: "management",
    title: "Diploma in Human Resources Management",
    badge: "Diploma",
    description:
      "Focused on HR principles, recruitment, and organizational behavior in healthcare settings. NCVRT affiliated.",
    duration: "1 Year",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&q=80&fit=crop",
  },
];

export { COURSES, CATEGORIES };