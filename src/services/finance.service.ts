import type { Invoice, Payment, FeeStructure } from "@/types/finance.types";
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

export const financeService = {
  async getInvoices(studentId?: string, params?: PaginationParams) {
    const query = new URLSearchParams();
    if (studentId) query.append("studentId", studentId);
    if (params) Object.entries(params).forEach(([k, v]) => query.append(k, String(v)));
    const res = await fetch(`${API_URL}/api/finance/invoices?${query.toString()}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getInvoiceById(id: string) {
    const res = await fetch(`${API_URL}/api/finance/invoices/${id}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async recordPayment(payment: Partial<Payment>) {
    const res = await fetch(`${API_URL}/api/finance/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payment),
    });
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getStudentBalance(studentId: string) {
    const res = await fetch(`${API_URL}/api/finance/balances/${studentId}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },

  async getFeeStructure(programme: string, academicYear: string) {
    const query = new URLSearchParams({ programme, academicYear }).toString();
    const res = await fetch(`${API_URL}/api/finance/fee-structure?${query}`);
    if (!res.ok) throw await getErrorFromResponse(res);
    const data = await res.json();
    return data.data;
  },
};
