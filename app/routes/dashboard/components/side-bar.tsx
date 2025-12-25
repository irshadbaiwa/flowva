import { NavLink } from "react-router";
import { cn } from "~/lib/utils";
import { navLinks } from "./nav-links";
import { useAuth } from "~/hooks/use-auth";

export const SideBar = () => {
  const { user } = useAuth();

  return (
    <div className="h-full w-full flex flex-col px-4 py-3 justify-between overflow-x-hidden">
      <div className="flex flex-col items-center gap-y-4 pt-1">
        {/* Logo */}
        <img src="/flowva-logo.png" className="w-36 h-auto" />
        {/* Links */}
        <nav className="w-full flex flex-col gap-2">
          {navLinks.map((item, index) => (
            <NavLink
              key={index}
              to={item.link}
              className={({ isActive }) =>
                cn(
                  "w-full flex flex-nowrap items-center gap-2 p-4 rounded-md overflow-hidden",
                  "hover:fill-primary hover:text-primary hover:bg-primary/15",
                  isActive
                    ? "fill-primary text-primary bg-primary/20"
                    : "fill-foreground text-foreground bg-transparent"
                )
              }
              end
            >
              <item.icon className="size-4 text-inherit shrink-0" />
              <span className="flex-1 text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="space-y-2">
        <hr className="w-full h-px bg-border" />
        <div>{user?.email ?? "User"}</div>
      </div>
    </div>
  );
};
