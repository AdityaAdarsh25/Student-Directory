export type Student = {
  id: number;
  student_id: string;
  student_name: string;
  date_of_birth: string;
  year_of_study: number | string;
  department: string;
  profile_picture: string | null;
};

export type StudentListResponse = {
  data: Student[];
  meta: { page: number; per_page: number; total: number; total_pages: number };
};