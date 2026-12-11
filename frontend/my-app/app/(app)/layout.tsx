"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AppNavbar from "../../components/layout/AppNavbar";
import { useMe } from "@/lib/useMe";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { me, loading } = useMe();

  useEffect(() => {
    if (!loading && !me) router.replace("/login");
  }, [loading, me, router]);

  if (loading || !me) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="size-10 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
      </div>
    );
  }

  return (
    <>
      <AppNavbar me={me} />
      {children}
    </>
  );
}