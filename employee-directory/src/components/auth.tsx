"use client";

import { useAuthenticate } from "@daveyplate/better-auth-ui";
import { ReactNode } from "react";

export function SignedIn({ children }: { children: ReactNode }) {
  const { data, isPending } = useAuthenticate();
  if (isPending || !data) return null;
  return <>{children}</>;
}

export function SignedOut({ children }: { children: ReactNode }) {
  const { data, isPending } = useAuthenticate();
  if (isPending || data) return null;
  return <>{children}</>;
}

export function AuthLoading({ children }: { children: ReactNode }) {
  const { isPending } = useAuthenticate();
  if (!isPending) return null;
  return <>{children}</>;
}