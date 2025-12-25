import { Button } from "~/components/ui/button";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Flowvahub" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Home() {
  return (
    <main className="p-8 text-primary font-medium">
      <Button>Hello Flowva</Button>
    </main>
  );
}
