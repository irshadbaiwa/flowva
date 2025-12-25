import { LoginForm } from "~/components/login-form";

export function meta() {
  return [
    { title: "Flowvahub | Login" },
    { name: "description", content: "Discover, manage, and share top tools!" },
  ];
}

export default function Login() {
  return (
    <div className="w-full max-w-sm">
      <LoginForm />
    </div>
  );
}
