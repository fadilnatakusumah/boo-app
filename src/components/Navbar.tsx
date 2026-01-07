import { Menu, Search } from "lucide-react";
import { Bebas_Neue } from "next/font/google";
import Button from "./ui/Button";
import { useNavbarContext } from "@/providers/NavbarProvider";

const bebasSans = Bebas_Neue({
  variable: "--font-bebas-sans",
  weight: "400",
});

function Navbar() {
  const { toggle, setToggle } = useNavbarContext();

  return (
    <nav className="w-full bg-black flex items-center gap-3 px-6 py-2">
      <div className="cursor-pointer" onClick={() => setToggle(!toggle)}>
        <Menu size={32} />
      </div>
      <div style={bebasSans.style} className="text-3xl">
        BOO
      </div>
      <div className="flex gap-2 rounded-3xl w-full px-3 py-2 shadow-light">
        <Search size={24} />
        <input placeholder="Search" className="w-full outline-none" />
      </div>
      <Button>SIGN IN</Button>
    </nav>
  );
}

export default Navbar;
