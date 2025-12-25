import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import { Bell, Menu } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "~/components/ui/sheet";
import { cn } from "~/lib/utils";
import { navLinks } from "./nav-links";

export const MenuBar = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const Header =
    navLinks.find((item) => item.link === pathname)?.header ??
    navLinks[0].header;

  const [open, setOpen] = useState(false);

  return (
    <div className="px-3 py-4 flex gap-3 items-center">
      <div className="block lg:hidden shrink-0">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="h-full w-full grid place-items-center">
              <Menu className="size-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader className="flex items-center justify-center">
              {/* Logo */}
              <img src="/flowva-logo.png" className="w-36 h-auto" />
            </SheetHeader>
            {/* Links */}
            <nav className="w-full px-4 flex flex-col gap-2">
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
                  onClick={() => setOpen(false)}
                  end
                >
                  <item.icon className="size-4 text-inherit shrink-0" />
                  <span className="flex-1 text-sm font-medium">
                    {item.name}
                  </span>
                </NavLink>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex-1 space-y-1">
        <Header />
      </div>
      <div className="shrink-0">
        <Button variant={"ghost"} size={"icon-lg"} className="bg-[#e2e8f0]">
          <Bell className="size-4 fill-foreground" />
        </Button>
      </div>
    </div>
  );
};
