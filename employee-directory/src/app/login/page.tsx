"use client";
import { EmailPasswordForm } from "@daveyplate/better-auth-ui";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <EmailPasswordForm />
    </main>
  );
}