/**
 * Database Schema for Medical College Management System
 * 
 * This file documents the MySQL database schema required for the application.
 * Execute this script to set up the database tables.
 */

-- Users and Authentication
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  role ENUM('super_admin', 'principal', 'registrar', 'academic_dean', 'finance_officer', 'lecturer', 'exam_officer', 'librarian', 'hostel_officer', 'ict_support', 'student', 'guardian') NOT NULL,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Students
CREATE TABLE students (
  id VARCHAR(36) PRIMARY KEY,
  admission_number VARCHAR(50) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  date_of_birth DATE,
  gender ENUM('m', 'f', 'other'),
  status ENUM('prospect', 'applicant', 'admitted', 'enrolled', 'on_leave', 'suspended', 'graduated', 'withdrawn') DEFAULT 'prospect',
  programme_id VARCHAR(36),
  intake_period VARCHAR(50),
  credential_type ENUM('certificate', 'diploma', 'advanced_diploma', 'degree'),
  guardian_name VARCHAR(100),
  guardian_phone VARCHAR(20),
  next_of_kin VARCHAR(100),
  medical_flags TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_admission_number (admission_number),
  INDEX idx_email (email),
  INDEX idx_status (status),
  FOREIGN KEY (programme_id) REFERENCES programmes(id)
);

-- Programmes
CREATE TABLE programmes (
  id VARCHAR(36) PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  department VARCHAR(100),
  credential_type ENUM('certificate', 'diploma', 'advanced_diploma', 'degree'),
  duration INT,
  duration_unit ENUM('months', 'years'),
  description TEXT,
  total_credits INT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_code (code)
);

-- Fee Structures
CREATE TABLE fee_structures (
  id VARCHAR(36) PRIMARY KEY,
  programme_id VARCHAR(36),
  academic_year VARCHAR(10),
  semester INT,
  tuition_fee DECIMAL(12, 2),
  lab_fee DECIMAL(12, 2),
  facilities_fee DECIMAL(12, 2),
  miscellaneous_fee DECIMAL(12, 2),
  total_fee DECIMAL(12, 2),
  currency VARCHAR(3) DEFAULT 'KES',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (programme_id) REFERENCES programmes(id)
);

-- Invoices
CREATE TABLE invoices (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36),
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  issue_date DATE,
  due_date DATE,
  total_amount DECIMAL(12, 2),
  paid_amount DECIMAL(12, 2) DEFAULT 0,
  balance_amount DECIMAL(12, 2),
  status ENUM('draft', 'sent', 'partially_paid', 'paid', 'overdue', 'cancelled') DEFAULT 'draft',
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  INDEX idx_student_id (student_id),
  INDEX idx_status (status)
);

-- Payments
CREATE TABLE payments (
  id VARCHAR(36) PRIMARY KEY,
  invoice_id VARCHAR(36),
  student_id VARCHAR(36),
  amount DECIMAL(12, 2),
  payment_date TIMESTAMP,
  method ENUM('bank_transfer', 'cash', 'cheque', 'mobile_money', 'credit_card'),
  reference VARCHAR(100),
  receipt_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (invoice_id) REFERENCES invoices(id),
  FOREIGN KEY (student_id) REFERENCES students(id),
  INDEX idx_student_id (student_id)
);

-- Course Units
CREATE TABLE course_units (
  id VARCHAR(36) PRIMARY KEY,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  programme_id VARCHAR(36),
  semester INT,
  credits INT,
  credit_hours INT,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (programme_id) REFERENCES programmes(id)
);

-- Exam Schedules
CREATE TABLE exam_schedules (
  id VARCHAR(36) PRIMARY KEY,
  academic_year VARCHAR(10),
  exam_type ENUM('CAT', 'PRACTICAL', 'OSCE', 'ENDTERM'),
  course_unit_id VARCHAR(36),
  exam_date DATE,
  start_time TIME,
  end_time TIME,
  venue VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_unit_id) REFERENCES course_units(id)
);

-- Student Grades
CREATE TABLE student_grades (
  id VARCHAR(36) PRIMARY KEY,
  student_id VARCHAR(36),
  course_unit_id VARCHAR(36),
  grade VARCHAR(2),
  score DECIMAL(5, 2),
  exam_type VARCHAR(50),
  recorded_by VARCHAR(36),
  recorded_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_unit_id) REFERENCES course_units(id),
  INDEX idx_student_id (student_id)
);

-- Class Groups
CREATE TABLE class_groups (
  id VARCHAR(36) PRIMARY KEY,
  code VARCHAR(50),
  programme_id VARCHAR(36),
  academic_year VARCHAR(10),
  intake_period VARCHAR(50),
  semester INT,
  total_students INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (programme_id) REFERENCES programmes(id)
);

-- Student Applications
CREATE TABLE student_applications (
  id VARCHAR(36) PRIMARY KEY,
  applicant_name VARCHAR(100) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  applied_programme VARCHAR(255),
  intake_period VARCHAR(50),
  status ENUM('draft', 'submitted', 'under_review', 'accepted', 'rejected') DEFAULT 'draft',
  submission_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status)
);

-- Application Documents
CREATE TABLE application_documents (
  id VARCHAR(36) PRIMARY KEY,
  application_id VARCHAR(36),
  document_type VARCHAR(100),
  document_url VARCHAR(500),
  uploaded_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (application_id) REFERENCES student_applications(id)
);

-- Audit Logs
CREATE TABLE audit_logs (
  id VARCHAR(36) PRIMARY KEY,
  user_id VARCHAR(36),
  action VARCHAR(100),
  table_name VARCHAR(100),
  record_id VARCHAR(36),
  old_values JSON,
  new_values JSON,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_id (user_id),
  INDEX idx_timestamp (timestamp)
);
