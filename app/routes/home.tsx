import { Navigate } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Flowvahub" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Home() {
  return <Navigate to={"/dashboard"} replace />;
}
