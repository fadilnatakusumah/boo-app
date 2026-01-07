import { NavbarProvider } from "@/providers/NavbarProvider";
import { Roboto } from "next/font/google";
import { PropsWithChildren } from "react";
import Navbar from "./Navbar";

const robotoSans = Roboto({
  variable: "--font-roboto-sans",
});

function Layout({ children }: PropsWithChildren) {
  return (
    <div
      className={`h-screen flex flex-col w-full overflow-x-hidden ${robotoSans.className}`}
    >
      <NavbarProvider>
        <Navbar />
        {children}
      </NavbarProvider>
    </div>
  );
}

export default Layout;
