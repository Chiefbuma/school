// User and authentication types
export enum UserRole {
  SUPER_ADMIN = "super_admin",
  PRINCIPAL = "principal",
  REGISTRAR = "registrar",
  ACADEMIC_DEAN = "academic_dean",
  FINANCE_OFFICER = "finance_officer",
  LECTURER = "lecturer",
  EXAM_OFFICER = "exam_officer",
  LIBRARIAN = "librarian",
  HOSTEL_OFFICER = "hostel_officer",
  ICT_SUPPORT = "ict_support",
  STUDENT = "student",
  GUARDIAN = "guardian",
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken?: string;
  expiresAt: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  session: AuthSession;
  message: string;
}
