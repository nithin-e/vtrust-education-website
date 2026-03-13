import DropdownItem from "./DropdownItem";

const COURSE_LINKS = [
  {
    label: "Optometry",
    items: [
      "B.Optom",
      "Diploma in Optometry",
      "Certificate Course",
      "M.Optom",
    ],
  },
  {
    label: "Healthcare",
    items: [
      "B.Sc Nursing",
      "GNM Nursing",
      "Paramedical Courses",
      "Pharmacy",
    ],
  },
  {
    label: "Management",
    items: [
      "MBA Healthcare",
      "Hospital Administration",
      "Health Informatics",
    ],
  },
  {
    label: "Eye Care",
    items: [
      "Contact Lens Practice",
      "Low Vision Aids",
      "Paediatric Optometry",
    ],
  },
  {
    label: "Gallery",
    items: [
      "Campus Gallery",
      "Events",
      "Sports",
      "Cultural",
    ],
  },
];

export default function SubNav() {
  return (
    <nav className="bg-white border-t border-blue-100 shadow-sm flex items-center px-8 gap-2">
      {COURSE_LINKS.map((item, i) => (
        <div key={item.label} className="flex items-center">
          <DropdownItem label={item.label} items={item.items} />
          {i < COURSE_LINKS.length - 1 && (
            <span className="text-gray-300 text-base select-none">|</span>
          )}
        </div>
      ))}
    </nav>
  );
}