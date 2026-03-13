
import SubNav from "./SubNav";
import MainNav from "./MainNav";
import TopBar from "./Topbar";

export default function Navbar() {
  return (
    <header className="w-full sticky top-0 z-50 shadow-lg">
      <TopBar />

      <MainNav />

    
      <SubNav />
    </header>
  );
}