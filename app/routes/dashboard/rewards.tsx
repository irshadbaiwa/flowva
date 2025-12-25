import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Flowvahub" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Rewards() {
  return <main className="p-8 text-primary font-medium">Rewards page</main>;
}
