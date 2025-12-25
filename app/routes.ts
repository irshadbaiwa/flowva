import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("dashboard", "routes/dashboard/dashboard.tsx", [
    // child routes
    index("routes/dashboard/home.tsx"),
    route("rewards", "routes/dashboard/rewards.tsx"),
  ]),
] satisfies RouteConfig;
