// Student related types
export enum StudentStatus {
  PROSPECT = "prospect",
  APPLICANT = "applicant",
  ADMITTED = "admitted",
  ENROLLED = "enrolled",
  ON_LEAVE = "on_leave",
  SUSPENDED = "suspended",
  GRADUATED = "graduated",
  WITHDRAWN = "withdrawn",
}

export enum CredentialType {
  CERTIFICATE = "certificate",
  DIPLOMA = "diploma",
  ADVANCED_DIPLOMA = "advanced_diploma",
  DEGREE = "degree",
}

export interface Student {
  id: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: "m" | "f" | "other";
  status: StudentStatus;
  programme: string;
  intake: string;
  credentialType: CredentialType;
  guardianName?: string;
  guardianPhone?: string;
  nextOfKin?: string;
  medicalFlags?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface StudentApplication {
  id: string;
  applicantName: string;
  email: string;
  phone: string;
  appliedProgramme: string;
  intakePeriod: string;
  documents: string[];
  status: "draft" | "submitted" | "under_review" | "accepted" | "rejected";
  submissionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
