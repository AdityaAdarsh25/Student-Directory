"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GraduationCap, LogOut } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { Me } from "@/lib/useMe";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/students", label: "Students" },
];

export default function AppNavbar({ me }: { me: Me }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
        <Link
          href="/dashboard"
          className="mr-4 flex items-center gap-2 font-heading text-lg font-bold text-primary"
        >
          <GraduationCap className="size-6" />
          <span className="hidden sm:inline">Crestwood</span>
        </Link>

        <nav className="flex gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition",
                pathname.startsWith(l.href)
                  ? "bg-primary-soft text-primary"
                  : "text-muted hover:bg-primary-soft hover:text-ink",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Avatar name={me.student_name} filename={me.profile_picture} size="sm" />
          <span className="hidden text-sm font-medium md:inline">{me.student_name}</span>
          <Button variant="secondary" size="sm" onClick={logout}>
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}