import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),

  route("dashboard", "routes/dashboard/dashboard.tsx", [
    // child routes
    index("routes/dashboard/home.tsx"),
    route("discover", "routes/dashboard/discover.tsx"),
    route("library", "routes/dashboard/library.tsx"),
    route("tech-stack", "routes/dashboard/tech-stack.tsx"),
    route("subscriptions", "routes/dashboard/subscriptions.tsx"),
    route("rewards", "routes/dashboard/rewards.tsx"),
    route("account-settings", "routes/dashboard/account-settings.tsx"),
  ]),

  layout("routes/auth/layout.tsx", [
    route("login", "routes/auth/login.tsx"),
    route("signup", "routes/auth/signup.tsx"),
  ]),
] satisfies RouteConfig;
