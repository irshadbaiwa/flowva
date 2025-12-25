import { SignupForm } from "~/components/signup-form";

export function meta({}) {
  return [
    { title: "Flowvahub | Sign Up" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Signup() {
  return (
    <div className="w-full max-w-sm">
      <SignupForm />
    </div>
  );
}
