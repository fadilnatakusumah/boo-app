import { useNavbarContext } from "@/providers/NavbarProvider";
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
  const { toggle } = useNavbarContext();

  return (
    <aside
      className={clsx(
        "flex flex-col justify-between bg-black h-full px-6 bg-linear-to-tr from-black to-background",
        toggle ? "lg:left-0 -left-65 w-0" : "lg:w-65 w-90",
        "absolute lg:static bottom-0 h-full"
      )}
    >
      <div>
        <ul className="list-none m-0 p-0">
          {mainLinks.map((link) => (
            <SidebarLink
              key={link.text}
              icon={link.icon}
              text={link.text}
              isCollapsed={toggle}
            />
          ))}
        </ul>

        <ul className="list-none mt-7">
          {secondaryLinks.map((link) => (
            <SidebarLink
              key={link.text}
              icon={link.icon}
              text={link.text}
              isCollapsed={toggle}
            />
          ))}
        </ul>
      </div>

      {/* Sidebar Footer */}
      <div className="py-4">
        <div
          className={clsx(
            "flex items-center gap-6 mb-5",
            toggle && "flex-col items-center justify-center ml-3"
          )}
        >
          <div className="rounded-full shadow-light p-2 transition-all hover:scale-105 cursor-pointer">
            <Play size={18} />
          </div>
          <div className="rounded-full shadow-light p-2 transition-all hover:scale-105 cursor-pointer">
            <AppleIcon size={18} />
          </div>
        </div>

        <div
          className={clsx(
            "px-3 py-2 transition-all hover:scale-105 text-sm shadow-light w-min rounded-3xl mb-6",
            toggle && "-ml-2"
          )}
        >
          {toggle ? "en" : "English"}
        </div>

        <div
          className={clsx(
            "text-sm flex text-disabled items-center",
            toggle && "hidden"
          )}
        >
          We stand for love.
          <Heart
            className="ml-2"
            size={14}
            fill={globalStyles.primaryColor}
            color={globalStyles.primaryColor}
          />
        </div>

        <ul className={clsx("flex gap-2", toggle && "hidden")}>
          {footerLinks.map((item) => (
            <li key={item} className="text-disabled text-sm py-2">
              {item}
            </li>
          ))}
        </ul>

        <div className={clsx("text-disabled text-sm", toggle && "hidden")}>
          © 2026 Boo Enterprises, Inc.
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
