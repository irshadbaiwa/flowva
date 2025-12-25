import { Outlet, Navigate } from "react-router";
import AppLoadingIndicator from "~/components/ui/app-loader";
import { useAuth } from "~/hooks/use-auth";

export default function DashboardLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <AppLoadingIndicator />;
  if (!isAuthenticated) return <Navigate to={"/login"} replace />;

  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  );
}
