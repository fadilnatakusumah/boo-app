import { Menu, Search } from "lucide-react";
import { Bebas_Neue } from "next/font/google";

const bebasSans = Bebas_Neue({
  variable: "--font-bebas-sans",
  weight: "400",
});

function Navbar() {
  return (
    <nav className="w-full bg-yellow-800 flex items-center gap-3">
      <div className="cursor-pointer">
        <Menu size={32} />
      </div>
      <div style={bebasSans.style} className="text-3xl">BOO</div>
      <div className="flex border rounded-3xl w-full">
        <Search size={24} />
        <input placeholder="Search" className="w-full outline-none" />
      </div>
      <div>SIGN IN</div>
    </nav>
  );
}

export default Navbar;
