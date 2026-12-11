/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Button, { buttonStyles } from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import type { Student } from "@/lib/types";

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Electrical",
  "Mechanical",
  "Civil",
];

type Props = {
  student: Student | null; // null means we are adding a new student
  onSaved: () => void;
  onCancel: () => void;
};

export default function StudentForm({ student, onSaved, onCancel }: Props) {
  const [values, setValues] = useState({
    student_id: student?.student_id ?? "",
    student_name: student?.student_name ?? "",
    date_of_birth: student?.date_of_birth ?? "",
    year_of_study: student ? String(student.year_of_study) : "1",
    department: student?.department ?? DEPARTMENTS[0],
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<number | null>(null); // set once step 1 succeeds

  const departmentOptions = DEPARTMENTS.includes(values.department)
    ? DEPARTMENTS
    : [values.department, ...DEPARTMENTS];

  function set(key: keyof typeof values, value: string) {
    setValues({ ...values, [key]: value });
  }

  function handlePick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0];
    if (!picked) return;
    if (!picked.type.startsWith("image/")) {
      setErrors({ photo: "Please choose an image file." });
      return;
    }
    const allowedTypes = ["image/png", "image/jpeg"];

    if (!allowedTypes.includes(picked.type)) {
        setErrors({ photo: "Only PNG, JPG or JPEG images are allowed." });
        return;
    }

    if (picked.size > 2097152) {
      setErrors({ photo: "Image must be under 2 MB." });
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setErrors({});
    setFile(picked);
    setPreview(URL.createObjectURL(picked));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      // Step 1: save the text fields as JSON
      const existingId = savedId ?? student?.id; // undefined means "adding"
      const res = await fetch(existingId ? `/api/students/${existingId}` : "/api/students", {
        method: existingId ? "PUT":"POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setErrors(body?.messages ?? { error: `Request failed (${res.status})` });
        return;
      }
      const saved = await res.json();
      setSavedId(saved.id);

      // Step 2: upload the photo, only if one was picked
      if (file) {
        const fd = new FormData();
        fd.append("photo", file);
        const up = await fetch(`/api/students/${saved.id}/photo`, {
          method: "POST",
          body: fd, // note: no headers here, on purpose
        });
        if (!up.ok) {
          const body = await up.json().catch(() => null);
          setErrors(body?.messages ?? { photo: `Photo upload failed (${up.status})` });
          return;
        }
      }

      onSaved();
    } catch {
      setErrors({ error: "Could not reach the server" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center gap-4">
        {preview ? (
          <img src={preview} alt="Preview" className="size-28 rounded-full object-cover ring-2 ring-white" />
        ) : (
          <Avatar name={values.student_name || "?"} filename={student?.profile_picture} size="xl" />
        )}
        <div>
          <label className={`${buttonStyles({ variant: "secondary", size: "sm" })} cursor-pointer`}>
            <ImagePlus className="size-4" />
            Choose photo
            <input type="file" accept="image/*" className="sr-only" onChange={handlePick} />
          </label>
          <p className="mt-2 text-xs text-muted">JPG or PNG, under 2 MB.</p>
          {errors.photo && <p className="mt-1 text-xs text-red-600">{errors.photo}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Student name"
          value={values.student_name}
          onChange={(e) => set("student_name", e.target.value)}
          error={errors.student_name}
        />
        <Input
          label="Student ID"
          value={values.student_id}
          onChange={(e) => set("student_id", e.target.value)}
          error={errors.student_id}
        />
        <Input
          label="Date of birth"
          type="date"
          max={new Date().toISOString().split("T")[0]}
          value={values.date_of_birth}
          onChange={(e) => set("date_of_birth", e.target.value)}
          error={errors.date_of_birth}
        />
        <Select
          label="Year of study"
          value={values.year_of_study}
          onChange={(e) => set("year_of_study", e.target.value)}
          error={errors.year_of_study}
        >
          <option value="1">1st year</option>
          <option value="2">2nd year</option>
          <option value="3">3rd year</option>
          <option value="4">4th year</option>
        </Select>
        <Select
          label="Department"
          className="sm:col-span-2"
          value={values.department}
          onChange={(e) => set("department", e.target.value)}
          error={errors.department}
        >
          {departmentOptions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
      </div>

      {errors.error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{errors.error}</p>}

      <div className="flex justify-end gap-2 border-t border-line pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {student ? "Save changes" : "Add student"}
        </Button>
      </div>
    </form>
  );
}