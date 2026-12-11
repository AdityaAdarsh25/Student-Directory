"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, GraduationCap } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useMe } from "@/lib/useMe";

export default function LoginPage() {
  const router = useRouter();
  const { me } = useMe();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  // already logged in? skip the form
  useEffect(() => {
    if (me) router.replace("/dashboard");
  }, [me, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setErrors(body?.messages ?? { error: `Request failed (${res.status})` });
        return;
      }
      router.push("/dashboard");
    } catch {
      setErrors({ error: "Could not reach the server" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-primary to-primary-dark p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 size-96 rounded-full bg-white/10 blur-3xl" />
        <Link href="/" className="relative flex items-center gap-2 font-heading text-2xl font-bold">
          <GraduationCap className="size-8 text-accent" />
          Crestwood College
        </Link>
        <div className="relative">
          <h1 className="font-heading text-5xl font-bold leading-tight">
            Every student,
            <br />
            one directory.
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/80">
            Sign in to manage student records, photos and departments in one place.
          </p>
        </div>
        <p className="relative text-sm text-white/60">© Crestwood College</p>
      </section>

      <section className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink">
            <ArrowLeft className="size-4" />
            Back to homepage
          </Link>
          <h2 className="font-heading text-3xl font-bold">Welcome back</h2>
          <p className="mb-8 mt-2 text-muted">Sign in to continue to the dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            {errors.error && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{errors.error}</p>
            )}
            <Button type="submit" size="lg" loading={saving} className="w-full">
              Sign in
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}