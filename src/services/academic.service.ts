import type { Programme, CourseUnit, ExaminationSchedule, StudentGrade } from "@/types/academic.types";
import type { ApiResponse, PaginationParams } from "@/types/api.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

// Error helper
async function getErrorFromResponse(res: Response): Promise<Error> {
  try {
    const data = await res.json();
    return new Error(data.error || data.message || "Request failed");
  } catch {
    return new Error(`Request failed with status ${res.status}`);
  }
}

export const academicService = {
  async getProgrammes(params?: PaginationParams) {
    const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : "";
    const res = await fetch(`${API_URL}/api/academics/programmes${queryString}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getProgrammeById(id: string) {
    const res = await fetch(`${API_URL}/api/academics/programmes/${id}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getCourseUnits(programmeId: string) {
    const query = new URLSearchParams({ programme: programmeId }).toString();
    const res = await fetch(`${API_URL}/api/academics/courses?${query}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getExamSchedule(courseUnitId: string) {
    const query = new URLSearchParams({ courseUnitId }).toString();
    const res = await fetch(`${API_URL}/api/academics/exams?${query}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getStudentGrades(studentId: string) {
    const res = await fetch(`${API_URL}/api/academics/grades/${studentId}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },
};
