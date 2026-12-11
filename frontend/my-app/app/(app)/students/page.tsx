"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Users, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";
import { fieldStyles } from "@/components/ui/fieldStyles";
import StudentCard from "@/components/students/StudentCard";
import StudentForm from "@/components/students/StudentForm";
import type { Student, StudentListResponse } from "@/lib/types";

export default function StudentsPage() {
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [students, setStudents] = useState<Student[]>([]);
  const [meta, setMeta] = useState<StudentListResponse["meta"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(""); // what is typed in the box
  const [debounced, setDebounced] = useState(""); // what we actually send

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [toDelete, setToDelete] = useState<Student | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // wait 300 ms after the last keystroke, then apply the search and go back to page 1
  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => {
    let cancelled = false; // ignore answers that arrive after a newer request started
    const qs = new URLSearchParams({ page: String(page), per_page: "8" });
    if (debounced) qs.set("search", debounced);

    fetch(`/api/students?${qs}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((json: StudentListResponse) => {
        if (cancelled) return;
        setStudents(json.data);
        setMeta(json.meta);
        setError("");
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, reload, debounced]);

  function openAdd() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(student: Student) {
    setEditing(student);
    setFormOpen(true);
  }

  function handleSaved() {
    setFormOpen(false);
    setReload((r) => r + 1);
  }

  async function confirmDelete() {
    if (!toDelete) return;
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch(`/api/students/${toDelete.id}`, { method: "DELETE" });
      if (!res.ok) {
        setDeleteError(`Delete failed (${res.status})`);
        return;
      }
      setToDelete(null);
      // if we just deleted the last card on page 2+, step back a page
      if (students.length === 1 && page > 1) setPage(page - 1);
      else setReload((r) => r + 1);
    } catch {
      setDeleteError("Could not reach the server");
    } finally {
      setDeleting(false);
    }
  }

  const subtitle = !meta
    ? "Loading…"
    : debounced
      ? `${meta.total} ${meta.total === 1 ? "result" : "results"} for “${debounced}”`
      : `${meta.total} students enrolled`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">Student Directory</h1>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID or department"
              aria-label="Search students"
              className={`${fieldStyles(false)} pl-10 pr-9`}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition hover:bg-primary-soft hover:text-ink"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <Button variant="accent" size="lg" onClick={openAdd}>
            <Plus className="size-5" />
            Add student
          </Button>
        </div>
      </div>

      {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-line/60" />
          ))}
        </div>
      ) : students.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-14 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            {debounced ? <Search className="size-7" /> : <Users className="size-7" />}
          </div>
          {debounced ? (
            <>
              <h2 className="font-heading text-xl font-semibold">No matches for “{debounced}”</h2>
              <p className="text-sm text-muted">Try a different name, student ID or department.</p>
              <Button variant="secondary" onClick={() => setSearch("")}>
                Clear search
              </Button>
            </>
          ) : (
            <>
              <h2 className="font-heading text-xl font-semibold">No students yet</h2>
              <p className="text-sm text-muted">Add the first student to start the directory.</p>
              <Button onClick={openAdd}>Add student</Button>
            </>
          )}
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {students.map((s) => (
            <StudentCard key={s.id} student={s} onEdit={() => openEdit(s)} onDelete={() => setToDelete(s)} />
          ))}
        </div>
      )}

      {meta && meta.total_pages > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <Button variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span className="text-sm text-muted">
            Page {meta.page} of {meta.total_pages}
          </span>
          <Button variant="secondary" disabled={page >= meta.total_pages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      )}

      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editing ? "Edit student" : "Add student"}
        size="lg"
      >
        {formOpen && (
          <StudentForm
            key={editing?.id ?? "new"}
            student={editing}
            onSaved={handleSaved}
            onCancel={() => setFormOpen(false)}
          />
        )}
      </Modal>

      <Modal
        open={toDelete !== null}
        onClose={() => setToDelete(null)}
        title="Delete student?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setToDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted">
          This will remove <span className="font-medium text-ink">{toDelete?.student_name}</span> from the
          directory.
        </p>
        {deleteError && <p className="mt-3 text-sm text-red-600">{deleteError}</p>}
      </Modal>
    </main>
  );
}