import {
  Compass,
  CreditCard,
  Gem,
  House,
  Layers,
  PackageOpen,
  UserRoundCog,
} from "lucide-react";
import { useAuth } from "~/hooks/use-auth";

export const navLinks = [
  {
    link: "/dashboard",
    name: "Home",
    icon: House,
    header: () => {
      const { user } = useAuth();
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">
            <span>
              {"Good " +
                (new Date().getHours() < 12
                  ? "morning, "
                  : new Date().getHours() < 16
                    ? "afternoon, "
                    : "evening, ")}
            </span>
            <span className="text-primary">{user?.email || "User"}</span>
          </h1>
        </div>
      );
    },
  },
  {
    link: "/dashboard/discover",
    name: "Discover",
    icon: Compass,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Discover</h1>
        </div>
      );
    },
  },
  {
    link: "/dashboard/library",
    name: "Library",
    icon: PackageOpen,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Library</h1>
          <div className="text-gray-600">Your personal library of tools.</div>
        </div>
      );
    },
  },
  {
    link: "/dashboard/tech-stack",
    name: "Tech Stack",
    icon: Layers,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Tech Stacks</h1>
          <div className="text-gray-600">
            Curated Tech Stacks of tools tailored to specific tasks or projects.
          </div>
        </div>
      );
    },
  },
  {
    link: "/dashboard/subscriptions",
    name: "Subscriptions",
    icon: CreditCard,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Subscriptions</h1>
        </div>
      );
    },
  },
  {
    link: "/dashboard/rewards",
    name: "Rewards Hub",
    icon: Gem,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Rewards</h1>
          <div className="text-gray-600">
            Earn points, unlock rewards, and celebrate your progress!
          </div>
        </div>
      );
    },
  },
  {
    link: "/dashboard/account-settings",
    name: "Settings",
    icon: UserRoundCog,
    header: () => {
      return (
        <div className="w-full space-y-1 lg:space-y-2">
          <h1 className="text-lg lg:text-2xl">Subscriptions</h1>
        </div>
      );
    },
  },
];
