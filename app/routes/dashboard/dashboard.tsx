import { Outlet, Navigate } from "react-router";
import AppLoadingIndicator from "~/components/ui/app-loader";
import { useAuth } from "~/hooks/use-auth";
import { SideBar } from "./components/side-bar";
import { MenuBar } from "./components/menu";

export default function DashboardLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <AppLoadingIndicator />;
  // if (!isAuthenticated) return <Navigate to={"/login"} replace />;

  return (
    <div className="flex flex-col md:flex-row h-dvh lg:overflow-hidden w-full">
      <aside className="hidden lg:block w-60 h-full shadow-md border-r border-black/10">
        <SideBar />
      </aside>
      <div className="w-full lg:hidden">
        <MenuBar />
      </div>
      <main className="bg-gray-50 flex-1 p-3 lg:px-6">
        <div className="hidden lg:block">
          <MenuBar />
        </div>
        <Outlet />
      </main>
    </div>
  );
}
