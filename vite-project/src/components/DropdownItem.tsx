
import { useState } from "react";

interface DropdownItemProps {
  label: string;
  items?: string[];
}

export default function DropdownItem({ label, items = [] }: DropdownItemProps) {
  const [open, setOpen] = useState(false);

  const hasDropdown = items && items.length > 0;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 text-blue-900 hover:text-blue-600 font-medium text-sm py-2 px-3 transition-colors">
        {label}
        {hasDropdown && (
          <svg
            className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </button>

      {hasDropdown && open && (
        <div className="absolute top-full left-0 mt-0 w-48 bg-white shadow-xl border border-gray-100 z-50 rounded-sm">
          {items && items.map((item) => (
            <a
              key={item}
              href="#"
              className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-600 hover:text-white transition-colors border-b border-gray-50 last:border-0"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}