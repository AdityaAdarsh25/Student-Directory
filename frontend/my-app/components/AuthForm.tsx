"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export type AuthField = { key: string; label: string; type?: string };

type Props = {
  title: string;
  fields: AuthField[];
  url: string;
  submitLabel: string;
  footer: React.ReactNode;
};

export default function AuthForm({ title, fields, url, submitLabel, footer }: Props) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    const body: Record<string, string | null> = { ...values };
    if (typeof body.phone === "string" && body.phone.trim() === "") body.phone = null;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => null);
        setErrors(json?.messages ?? { error: `Request failed (${res.status})` });
        return;
      }
      router.push("/");
    } catch {
      setErrors({ error: "Could not reach the server" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h1 className="mb-4 text-2xl font-bold text-gray-900">{title}</h1>
        <div className="space-y-3">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-sm font-medium text-gray-700">{f.label}</label>
              <input
                type={f.type ?? "text"}
                value={values[f.key] ?? ""}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900"
              />
              {errors[f.key] && <p className="mt-1 text-xs text-red-600">{errors[f.key]}</p>}
            </div>
          ))}
        </div>
        {errors.error && <p className="mt-3 text-sm text-red-600">{errors.error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="mt-5 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? "Please wait..." : submitLabel}
        </button>
        <p className="mt-4 text-center text-sm text-gray-600">{footer}</p>
      </form>
    </main>
  );
}