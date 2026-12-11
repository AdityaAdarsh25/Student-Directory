"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Users } from "lucide-react";
import Card from "@/components/ui/Card";
import { useMe } from "@/lib/useMe";

export default function DashboardPage() {
  const { me } = useMe();
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/students?per_page=1")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => setTotal(json?.meta?.total ?? null))
      .catch(() => setTotal(null));
  }, []);

  const firstName = me?.student_name.split(" ")[0] ?? "";

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-primary-dark p-8 text-white shadow-lg sm:p-10">
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-accent/25 blur-3xl" />
        <p className="relative text-sm font-medium uppercase tracking-widest text-white/70">Dashboard</p>
        <h1 className="relative mt-2 font-heading text-3xl font-bold sm:text-4xl">
          Welcome back{firstName && `, ${firstName}`}
        </h1>
        <p className="relative mt-2 max-w-xl text-white/80">
          Manage every student record from one place. Start with the directory.
        </p>
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-3">
        <Link href="/students" className="group lg:col-span-2">
          <Card interactive className="flex h-full flex-col justify-between gap-8 p-8">
            <div>
              <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <Users className="size-7" />
              </div>
              <h2 className="font-heading text-2xl font-bold">Student Directory</h2>
              <p className="mt-2 max-w-md text-muted">
                Browse, add, update and remove student records, including profile pictures.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-medium text-primary">
              Open directory
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </span>
          </Card>
        </Link>

        <div className="grid gap-5">
          <Card className="p-6">
            <p className="text-sm text-muted">Total students</p>
            <p className="mt-1 font-heading text-4xl font-bold text-primary">{total ?? "—"}</p>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-2 text-sm text-muted">
              <Mail className="size-4" />
              Signed in as
            </div>
            <p className="mt-1 break-all font-medium">{me?.email ?? "—"}</p>
          </Card>
        </div>
      </section>
    </main>
  );
}