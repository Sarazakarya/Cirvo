import type { ReactNode } from "react";
import { AuthBrandPanel } from "../organisms/AuthBrandPanel";

type AuthLayoutProps = {
  children: ReactNode;
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="min-h-dvh w-full bg-white md:grid md:grid-cols-2">
      <AuthBrandPanel />

      <section className="flex min-h-dvh w-full items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
        {children}
      </section>
    </main>
  );
}
