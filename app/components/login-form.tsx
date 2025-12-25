import { useState } from "react";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Link } from "react-router";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-[#6D28D9] font-semibold w-full text-center text-lg lg:text-2xl">
            Log in to flowva
          </CardTitle>
          <CardDescription>
            Log in to receive personalized recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <div className="relative w-full">
                  <Input
                    id="password"
                    type={showPwd ? "text" : "password"}
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute z-10 top-1/2 -translate-y-1/2 right-3 text-xs text-[#A78BFA]"
                    onClick={() => setShowPwd((prev) => !prev)}
                  >
                    {showPwd ? "Hide" : "Show"}
                  </button>
                </div>
                <div className="flex justify-end">
                  <Link
                    to="#"
                    className="ml-auto inline-block text-sm text-primary underline-offset-4 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </Field>
              <Field>
                <Button type="submit" size={"lg"}>
                  Sign in
                </Button>
              </Field>
              <div className="flex flex-nowrap gap-2 items-center">
                <hr className="flex-1 h-px bg-border" />
                <span className="text-[#A78BFA] text-xs">or</span>
                <hr className="flex-1 h-px bg-border" />
              </div>
              <Field>
                <Button
                  variant="outline"
                  size={"lg"}
                  type="button"
                  className="rounded-md"
                >
                  Sign in with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link to="/signup" className="text-primary">
                    Sign up
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
