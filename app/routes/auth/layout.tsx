import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="bg-linear-to-br from-[#9013fe] to-[#6D28D9] flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <Outlet />
    </div>
  );
}
