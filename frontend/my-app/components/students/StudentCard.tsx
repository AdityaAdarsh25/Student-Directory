import { Pencil, Trash2 } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import type { Student } from "@/lib/types";

const yearLabels: Record<string, string> = {
  "1": "1st year",
  "2": "2nd year",
  "3": "3rd year",
  "4": "4th year",
};

type Props = { student: Student; onEdit: () => void; onDelete: () => void };

export default function StudentCard({ student, onEdit, onDelete }: Props) {
  const dob = new Date(`${student.date_of_birth}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Card interactive className="flex flex-col items-center p-6 text-center">
      <Avatar name={student.student_name} filename={student.profile_picture} size="xl" />
      <h3 className="mt-4 font-heading text-lg font-semibold">{student.student_name}</h3>
      <p className="text-sm text-muted">{student.student_id}</p>

      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-primary">
          {student.department}
        </span>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
          {yearLabels[String(student.year_of_study)] ?? `Year ${student.year_of_study}`}
        </span>
      </div>
      <p className="mt-3 text-xs text-muted">Born {dob}</p>

      <div className="mt-5 flex w-full gap-2 border-t border-line pt-4">
        <Button variant="secondary" size="sm" className="flex-1" onClick={onEdit}>
          <Pencil className="size-4" />
          Edit
        </Button>
        <Button variant="danger" size="sm" className="flex-1" onClick={onDelete}>
          <Trash2 className="size-4" />
          Delete
        </Button>
      </div>
    </Card>
  );
}