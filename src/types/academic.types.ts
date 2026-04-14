// Academic related types
export interface Programme {
  id: string;
  code: string;
  name: string;
  department: string;
  credentialType: string;
  duration: number;
  durationUnit: "months" | "years";
  description?: string;
  totalCredits: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseUnit {
  id: string;
  code: string;
  name: string;
  programme: string;
  semester: number;
  credits: number;
  creditHours: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ClassGroup {
  id: string;
  code: string;
  programme: string;
  academicYear: string;
  intakePeriod: string;
  semester: number;
  totalStudents: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ExaminationSchedule {
  id: string;
  academicYear: string;
  examType: "CAT" | "PRACTICAL" | "OSCE" | "ENDTERM";
  courseUnitId: string;
  examDate: Date;
  startTime: string;
  endTime: string;
  venue: string;
  invigilators: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface StudentGrade {
  id: string;
  studentId: string;
  courseUnitId: string;
  grade: string;
  score: number;
  examType: string;
  recordedBy: string;
  recordedDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
