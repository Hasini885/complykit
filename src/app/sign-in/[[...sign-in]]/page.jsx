import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { OtpSignIn } from "@/components/auth/otp-sign-in";

export const metadata = { title: "Sign in", robots: { index: false } };

export default function SignInPage() {
  return (
    <AuthShell mode="sign-in">
      <Suspense>
        <OtpSignIn />
      </Suspense>
    </AuthShell>
  );
}
