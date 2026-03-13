const NAV_LINKS = [
  { label: "HOME" },
  { label: "ABOUT US" },
  { label: "COURSES" },
  { label: "FACILITIES" },
  { label: "CAMPUS" },
  { label: "AFFILIATIONS" },
  { label: "CONTACT US" },
];

interface NavLinkProps {
  label: string;
}

function NavLink({ label }: NavLinkProps) {
  return (
    <a
      href="#"
      className="text-white font-bold text-sm tracking-wider px-4 py-3 hover:text-yellow-300 transition-colors whitespace-nowrap"
    >
      {label}
    </a>
  );
}

function Divider() {
  return <span className="text-blue-300 text-lg select-none">|</span>;
}

export default function MainNav() {
  return (
    <nav className="bg-blue-700 flex items-center justify-center">
      {NAV_LINKS.map((link, i) => (
        <div key={link.label} className="flex items-center">
          <NavLink label={link.label} />
          {i < NAV_LINKS.length - 1 && <Divider />}
        </div>
      ))}
    </nav>
  );
}