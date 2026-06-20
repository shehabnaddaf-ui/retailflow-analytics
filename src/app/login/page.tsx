"use client";

import { LoginCard } from "@/components/dashboard/LoginCard";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.15),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 start-1/4 h-96 w-96 rounded-full bg-accent-secondary/10 blur-3xl"
        aria-hidden="true"
      />
      <LoginCard />
    </div>
  );
}
