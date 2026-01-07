import { globalStyles } from "@/styles/globals";
import clsx from "clsx";
import {
  Home,
  Heart,
  MessageCircle,
  User,
  Users,
  Notebook,
  Sun,
  Play,
  AppleIcon,
} from "lucide-react";

const mainLinks = [
  { icon: Home, text: "Home" },
  { icon: Heart, text: "Match" },
  { icon: MessageCircle, text: "Message" },
  { icon: User, text: "Profile" },
];

const secondaryLinks = [
  { icon: Users, text: "Personality Database" },
  { icon: Notebook, text: "Personality Tests" },
  { icon: Sun, text: "Resource" },
];

const footerLinks = ["Terms", "Privacy", "FAQ", "Safety Tips"];

function SidebarLink({ icon: Icon, text, isCollapsed }: any) {
  return (
    <li className="flex items-center gap-4 py-3.5 transition-all hover:scale-105 cursor-pointer">
      <span>
        <Icon />
      </span>
      <span
        className={clsx(
          "whitespace-nowrap transition-all duration-300",
          isCollapsed ? "hidden opacity-0" : "opacity-100"
        )}
      >
        {text}
      </span>
    </li>
  );
}

function Sidebar() {
  return (
    <aside className="w-65 flex flex-col justify-between bg-black h-full px-6 bg-linear-to-tr  from-black to-background">
      <div>
        <ul className="list-none m-0 p-0">
          {mainLinks.map((link) => (
            <SidebarLink key={link.text} icon={link.icon} text={link.text} />
          ))}
        </ul>

        <ul className="list-none mt-7">
          {secondaryLinks.map((link) => (
            <SidebarLink key={link.text} icon={link.icon} text={link.text} />
          ))}
        </ul>
      </div>

      {/* Sidebar Footer */}
      <div className="py-4">
        <div className="flex items-center gap-6 mb-5">
          <div className="rounded-full shadow-light p-2 transition-all hover:scale-105 cursor-pointer">
            <Play size={18} />
          </div>
          <div className="rounded-full shadow-light p-2 transition-all hover:scale-105 cursor-pointer">
            <AppleIcon size={18} />
          </div>
        </div>

        <div className="px-3 py-2 transition-all hover:scale-105 text-sm shadow-light w-min rounded-3xl mb-6">
          English
        </div>

        <div className="text-sm flex text-disabled items-center">
          We stand for love.
          <Heart
            className="ml-2"
            size={14}
            fill={globalStyles.primaryColor}
            color={globalStyles.primaryColor}
          />
        </div>

        <ul className="flex gap-2">
          {footerLinks.map((item) => (
            <li key={item} className="text-disabled text-sm py-2">
              {item}
            </li>
          ))}
        </ul>

        <div className="text-disabled text-sm">
          © 2026 Boo Enterprises, Inc.
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
