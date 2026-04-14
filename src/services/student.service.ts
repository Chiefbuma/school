import type { Student, StudentApplication } from "@/types/student.types";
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

// Student service
export const studentService = {
  async getStudents(params?: PaginationParams) {
    const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : "";
    const res = await fetch(`${API_URL}/api/students${queryString}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    return res.json();
  },

  async getStudentById(id: string) {
    const res = await fetch(`${API_URL}/api/students/${id}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async createStudent(student: Partial<Student>) {
    const res = await fetch(`${API_URL}/api/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async updateStudent(id: string, student: Partial<Student>) {
    const res = await fetch(`${API_URL}/api/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    });
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async deleteStudent(id: string) {
    const res = await fetch(`${API_URL}/api/students/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw await getErrorFromResponse(res);
    return res.json();
  },
};

// Student applications service
export const applicationService = {
  async submitApplication(application: Partial<StudentApplication>) {
    const res = await fetch(`${API_URL}/api/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(application),
    });
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getApplicationStatus(applicationId: string) {
    const res = await fetch(`${API_URL}/api/applications/${applicationId}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },
};
