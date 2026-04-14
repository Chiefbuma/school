School Management Website and Mobile App Implementation Plan
For a Medical Training College in Kenya

Proposed stack	Next.js 14+ App Router, TypeScript, ShadCN UI, Tailwind CSS, TanStack Table, React Hook Form, Recharts, Lucide React, Next.js API Routes, MySQL 8.0, bcryptjs, date-fns, exceljs, Docker
Delivery scope	Public website, admin web platform, staff portal, student portal, parent/guardian access, and mobile app APIs
Document purpose	Define business scope, modules, workflows, database schema, core tables, fields, and implementation roadmap

Prepared as a product and technical planning document covering scope, architecture, modules, database design, implementation phases, and launch priorities.
Target institution profile: Kenyan medical training college offering certificate, diploma, practical, and clinical-based programmes.
 
1. Executive Summary
This solution should be built as a unified school management platform with a public website, a secure web application, and a mobile-ready API layer. The website will drive admissions and institutional visibility, while the authenticated platform will manage the full student lifecycle from application to graduation.
Because this is a medical training college, the system must go beyond a normal school ERP. It should support practical teaching, laboratory sessions, clinical rotations, competency tracking, fee compliance, exam governance, and structured communication between students, lecturers, and administrators.
The recommended architecture uses Next.js 14+ App Router for a server-centric application, TypeScript for maintainability, MySQL 8.0 for transactional data, and a modern component stack based on ShadCN UI, Tailwind CSS, TanStack Table, Recharts, React Hook Form, and Roboto Condensed
2. Strategic Goals
•	Digitize admissions, registration, teaching, assessment, finance, and student services in one platform.
•	Provide separate, role-based dashboards for management, staff, students, guardians, and support teams.
•	Enable a website-to-admission funnel: public marketing pages to online application to enrollment.
•	Support medical-college workflows such as clinical placement, practical assessments, and competency records.
•	Improve revenue collection through accurate invoicing, payment tracking, statements, and aging reports.
•	Give leadership a strong reporting layer covering enrollment, academic performance, attendance, and finance.
3. Recommended Product Scope
Area	What to Build
Public website	Marketing pages, admissions funnel, programme catalog, news/events, contact forms, downloads, FAQs
Secure web app	Administration, academic operations, finance, examinations, staff portal, student portal, reports
Mobile app/API scope	Student self-service, timetable, announcements, fee balance, exam results, attendance, discussions, notifications
Shared services	Authentication, RBAC, document storage, audit logs, notifications, exports, dashboards, integration endpoints

4. Technology Stack
Layer	Selected Tool	Reason
Frontend framework	Next.js 14+ App Router	Server components, route handlers, scalable app structure
Language	TypeScript	Type-safe frontend and backend code
UI	ShadCN UI + Tailwind CSS	Accessible reusable components and fast styling
Icons	Lucide React	Consistent iconography across dashboards and menus
Forms	React Hook Form	Performant form state management and validation flows
Tables	TanStack Table v8	Large datasets for students, fees, exams, attendance
Charts	Recharts	Admin dashboards and operational analytics
Backend	Next.js API Routes / Route Handlers	RESTful backend inside same monorepo
Database	MySQL 8.0	Relational data integrity and reporting
Auth security	bcryptjs	Secure password hashing
Utilities	date-fns, exceljs	Date handling and Excel exports
Local dev	Docker & Docker Compose	Consistent reproducible environments

5. Users and Access Model
Role	Primary Responsibilities
Super Admin	Platform configuration, institutions, permissions, audit, integrations
Principal / Campus Director	Institution-wide oversight, approvals, dashboard, reports
Registrar / Admissions Officer	Applications, admissions, enrollment, student records
Academic Dean / HOD	Programmes, curriculum, teaching allocations, quality assurance
Finance Officer / Bursar	Fees, invoicing, payments, receipting, reconciliation, waivers
Lecturer / Clinical Instructor	Lessons, attendance, assessments, results, student communication
Exam Officer	Exam timetable, marks approval, transcripts, progression
Librarian	Catalog, borrowing, returns, fines
Hostel Officer	Room allocation, occupancy, check-in / check-out
ICT / Support	User support, device/admin logs, environment monitoring
Student	Profile, fees, courses, timetable, attendance, results, discussions
Guardian / Sponsor	Fee balances, payments, notices, student progress access

6. Core Modules
Module	Functional Scope
Public Website / Landing Page	Homepage, about, programmes, intakes, admissions guide, faculty profiles, facilities, news, contact, FAQs, downloadable forms
Authentication & Access Control	Single login for web/mobile, role-based dashboards, password reset, OTP/email verification, session & audit controls
Onboarding & Admissions	Online application, document upload, review, offer letter, acceptance, student admission number generation, enrollment
Student Information System	Bio data, contacts, guardian/sponsor details, next of kin, documents, medical flags, programme/semester status
Curriculum & Academic Structure	Departments, programmes, curriculum versions, course units, credit hours, prerequisites, semester mapping
Classes & Lesson Management	Class groups, timetable, rooms/labs, lecturer allocation, lesson plans, attendance, make-up sessions
Examinations & Assessments	CATs, practicals, OSCEs, end-term exams, grading, moderation, results approval, transcripts, progression
Fees Management	Fee structures, invoices, payments, waivers, installments, receipts, debtor aging, finance reports, sponsor billing
Student-Teacher Interaction	Announcements, discussions, direct messaging, assignment feedback, reminders, push/email notifications
Clinical Placement / Practicum	Teaching hospitals/clinical sites, rotations, supervisors, logbooks, practical evaluations
Library & Learning Resources	Book catalog, borrowing, penalties, digital resources, reading lists
Hostel / Accommodation	Hostel blocks, rooms, bed space allocation, occupancy reports
HR & Staff Management	Staff profile, departments, contracts, qualifications, leave, teaching workload
Procurement / Inventory	Lab supplies, consumables, stock movements, reorder levels, issue tracking
Reports & Analytics	Enrollment trends, fee collection, academic performance, attendance, lecturer workload, compliance dashboards
Communication & Notifications	SMS/email/push notices for admissions, fee reminders, exam schedules, announcements
Document Management	Application attachments, transcripts, fee statements, clinical logbooks, policy documents
System Admin & Audit	Settings, academic calendars, backup policy, audit logs, permissions, API/integration settings

7. Website Landing Page Plan
The public-facing website should work as both a brand site and an admissions conversion platform. It should be fast, mobile-responsive, and connected to the online application workflow.
Page/Section	Required Content
Homepage	Hero section, call-to-action buttons, highlights, accreditation/affiliation section, quick links, testimonials, latest news
About	History, mission, vision, leadership, campus profile, facilities, governance
Programmes	Searchable programme list with filters by department, credential, duration, intake
Admissions	Requirements, how to apply, deadlines, fees guide, downloadable forms, FAQ
Departments	Department overviews, HOD profiles, curriculum summaries
Clinical Training	Teaching hospitals, practical labs, clinical placement model, competencies focus
Student Life	Accommodation, clubs, library, support services, transport info
News & Events	Announcements, events calendar, graduation stories, examination notices
Contact Us	Contact details, map, inquiry form, social links
Applicant CTA	Apply now, continue application, check application status

8. Authentication and Login Flows
Portal	Purpose
Student login	Access timetable, fees, results, attendance, announcements, discussions, profile
Staff login	Access teaching load, attendance, marks entry, timetables, student records
Admin login	Access operational modules, approvals, finance, reports, settings
Guardian login	Access fee balances, statements, and permitted student progress views
Applicant access	Start/continue application, upload documents, accept offer

•	Use email/username plus password as the default login flow, with password reset support.
•	Support role-based redirection after login to the correct dashboard.
•	Allow one user account to hold multiple roles where needed.
•	Store password hashes only using bcryptjs; never store plaintext passwords.
•	Log all sign-ins, password changes, blocked access attempts, and critical administrative actions.
9. End-to-End Business Workflow
Stage	Workflow Detail
1. Marketing & inquiry	Visitor lands on website, browses programmes, submits inquiry or starts application
2. Application	Applicant creates account, fills form, uploads documents, submits application
3. Review	Registrar reviews requirements, requests corrections if needed, issues offer/rejection
4. Acceptance & admission	Applicant accepts offer, student record is created, admission number generated
5. Enrollment	Student is assigned programme, intake, class group, semester, and fee structure
6. Teaching & attendance	Timetable is published, lessons are delivered, attendance is captured
7. Assessment	Assignments, CATs, practicals, and exams are created, marked, moderated, and approved
8. Finance	Invoices are issued, payments posted, balances updated, statements generated
9. Clinical practice	Students are allocated to clinical sites, hours tracked, practical evaluations recorded
10. Progression & completion	Results are consolidated, progression rules applied, transcripts and completion records generated

10. Medical Training College-Specific Requirements
•	Clinical placement planning across hospitals, clinics, laboratories, and simulation centres.
•	Practical and OSCE-style assessments in addition to normal CAT and final exam workflows.
•	Competency-focused curriculum records with theory, practical, and clinical hour tracking.
•	Laboratory / skills-lab room scheduling and capacity management.
•	Clinical supervisor assignment and student logbook/evaluation support.
•	Programme-level compliance notes for accredited health-training courses.
11. Recommended Web Dashboards
Dashboard	Key Widgets
Super Admin Dashboard	Institution statistics, user counts, module health, audit exceptions, recent activity
Principal Dashboard	Enrollment summary, fee collection, pass rates, attendance risk flags, pending approvals
Registrar Dashboard	Applications by intake, admitted students, missing documents, enrollment completion
Academic Dashboard	Teaching workload, timetable coverage, marks submission status, practical coverage
Finance Dashboard	Collection today, outstanding balances, unpaid invoices, reconciliation queue
Student Dashboard	Timetable, fee balance, notifications, current courses, attendance summary, pending tasks
Staff Dashboard	Today's classes, classes this week, submissions to mark, announcements, advisees

12. Mobile App Scope
The first mobile app release can be student-focused while the backend remains shared with the web platform.
Mobile Feature	Release 1 Scope
Authentication	Secure login, forgot password, device session management
Academics	Timetable, courses, attendance, assignments, results
Finance	Fee balance, invoices, receipts, statements
Communication	Announcements, discussion threads, push notifications
Profile	Student bio data, documents status, contacts
Clinical	Rotation allocation, hours completed, supervisor feedback visibility

13. Non-Functional Requirements
Category	Requirement
Security	bcryptjs password hashing, RBAC, audit trails, input validation, rate limiting, encrypted secrets, secure file upload rules
Performance	Server-centric rendering with App Router, indexed MySQL schema, pagination, caching for dashboards/reports
Scalability	Modular REST API routes, Dockerized local setup, environment-based config, background job support later
Accessibility	ShadCN UI accessibility baseline, keyboard support, contrast-aware Tailwind components
Reliability	Validation rules, transaction-safe fee posting, soft deletes for critical records, backups
Reporting	Excel exports using exceljs, printable PDF-ready views, aggregate reporting
Localization	Kenya-ready currency/date formats, institutional branding, multi-campus support

14. Suggested Project Structure
•	app/(public) for the public website and admissions marketing pages
•	app/(auth) for login, reset password, account verification, applicant access
•	app/(portal) for dashboards and role-restricted application pages
•	app/api/* route handlers for REST endpoints
•	components/ui for ShadCN UI components and components/modules for business features
•	lib for database access, auth, validation, permissions, notifications, exports, and shared utilities
•	db/migrations and db/seeders for schema management
15. Database Design Principles
•	Use bigint primary keys for all transactional tables.
•	Enforce foreign keys for academic, finance, and identity relationships.
•	Use soft delete fields only where institutional policy requires recoverability.
•	Add composite indexes on high-volume filters such as semester, class_group, student, invoice status, and payment date.
•	Store created_at and updated_at on operational tables to support auditing and troubleshooting.
•	Separate master data tables from transaction tables to simplify reporting and future integrations.
16. Core Relationship Summary
Relationship	Meaning
institutions -> campuses	One institution has many campuses
campuses -> departments	One campus has many departments
departments -> programmes	One department offers many programmes
programmes -> curriculum_versions -> courses	Each programme can have multiple curriculum versions; each version has many courses
academic_years -> semesters	Each academic year has one or more semesters
programme_intakes -> applications	Each intake receives many applications
students -> enrollments	A student may have one or more enrollment records over time
programmes + semesters -> class_groups	Class groups are tied to programme and semester
class_groups -> class_sessions -> attendance_records	A class has sessions; each session has per-student attendance
courses + class_groups -> exams -> exam_results	Exams are set per course/class and produce results per student
programmes/semesters -> fee_structures -> fee_structure_items	Fee structures define the billable items
students -> invoices -> invoice_items	Invoices carry student charges
payments -> payment_allocations -> invoices	Payments are allocated to one or more invoices
students -> student_clinical_rotations -> clinical_sites	Students are assigned to clinical sites through rotations
users -> audit_logs / notifications / announcements	User actions and outbound communications are traceable

17. Core Tables and Fields
The following schema covers the core platform. Additional specialized tables can be added later for procurement, alumni, CRM, payroll, and advanced integrations.
17.1 Foundation & Security
Institutions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Institution record	PK
name	VARCHAR(150)	Y	College/legal name	
code	VARCHAR(30)	Y	Short unique code	UNIQUE
type	VARCHAR(50)	Y	College / campus group	
email	VARCHAR(120)	N	Primary contact email	
phone	VARCHAR(30)	N	Primary phone	
kra_pin	VARCHAR(30)	N	Tax/business reference	
registration_no	VARCHAR(50)	N	Accreditation or institution reg no.	
county	VARCHAR(80)	N	County in Kenya	
postal_address	VARCHAR(255)	N	Postal address	
physical_address	VARCHAR(255)	N	Physical location	
logo_url	VARCHAR(255)	N	Brand asset path	
status	ENUM(active,inactive)	Y	Lifecycle status	
created_at	DATETIME	Y	Created timestamp	
updated_at	DATETIME	Y	Updated timestamp	

Campuses
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Campus record	PK
institution_id	BIGINT FK	Y	Owner institution	FK->institutions.id
name	VARCHAR(120)	Y	Campus name	
code	VARCHAR(20)	Y	Campus code	UNIQUE
county	VARCHAR(80)	N	County	
town	VARCHAR(80)	N	Town/city	
phone	VARCHAR(30)	N	Campus contact	
email	VARCHAR(120)	N	Campus email	
status	ENUM(active,inactive)	Y	Campus status	
created_at	DATETIME	Y	Created timestamp	

Departments
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Department record	PK
campus_id	BIGINT FK	Y	Owning campus	FK->campuses.id
name	VARCHAR(120)	Y	Department name	
code	VARCHAR(20)	Y	Department code	UNIQUE
head_staff_id	BIGINT FK	N	Head of department	FK->staff.id
description	TEXT	N	Department notes	
created_at	DATETIME	Y	Created timestamp	

Roles
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Role record	PK
name	VARCHAR(80)	Y	Role name	UNIQUE
scope	VARCHAR(40)	Y	System/academic/finance/etc	
description	VARCHAR(255)	N	Role summary	

Permissions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Permission record	PK
code	VARCHAR(100)	Y	Machine-readable permission	UNIQUE
name	VARCHAR(120)	Y	Permission label	
module	VARCHAR(60)	Y	Functional module	
description	VARCHAR(255)	N	Permission summary	

Role Permissions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Mapping record	PK
role_id	BIGINT FK	Y	Role	FK->roles.id
permission_id	BIGINT FK	Y	Permission	FK->permissions.id

Users
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Account record	PK
institution_id	BIGINT FK	Y	Institution owner	FK->institutions.id
campus_id	BIGINT FK	N	Default campus	FK->campuses.id
username	VARCHAR(80)	Y	Login username	UNIQUE
email	VARCHAR(120)	Y	Login email	UNIQUE
phone	VARCHAR(30)	N	Phone login/contact	
password_hash	VARCHAR(255)	Y	bcryptjs password hash	
is_email_verified	BOOLEAN	Y	Email verification status	
is_phone_verified	BOOLEAN	Y	Phone verification status	
last_login_at	DATETIME	N	Last login timestamp	
status	ENUM(active,blocked,pending,archived)	Y	Account state	
created_at	DATETIME	Y	Created timestamp	
updated_at	DATETIME	Y	Updated timestamp	

User Roles
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Mapping record	PK
user_id	BIGINT FK	Y	User account	FK->users.id
role_id	BIGINT FK	Y	Assigned role	FK->roles.id
campus_id	BIGINT FK	N	Optional scoped campus	FK->campuses.id
is_primary	BOOLEAN	Y	Primary role flag	

Staff
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Staff master record	PK
user_id	BIGINT FK	N	Linked user account	FK->users.id
campus_id	BIGINT FK	Y	Primary campus	FK->campuses.id
department_id	BIGINT FK	N	Department	FK->departments.id
staff_no	VARCHAR(40)	Y	Employee number	UNIQUE
first_name	VARCHAR(80)	Y	First name	
last_name	VARCHAR(80)	Y	Last name	
gender	ENUM(male,female,other)	N	Gender	
national_id	VARCHAR(30)	N	Kenyan ID/passport	
phone	VARCHAR(30)	N	Contact phone	
email	VARCHAR(120)	N	Work/personal email	
job_title	VARCHAR(120)	Y	Designation	
employment_type	ENUM(full_time,part_time,contract)	Y	Staff type	
hire_date	DATE	N	Date hired	
qualification_summary	TEXT	N	Academic/professional qualifications	
status	ENUM(active,inactive,on_leave)	Y	Staff status	

Guardians
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Guardian/sponsor record	PK
user_id	BIGINT FK	N	Optional portal login	FK->users.id
full_name	VARCHAR(150)	Y	Guardian or sponsor name	
relationship_type	VARCHAR(60)	Y	Parent, sponsor, guardian	
phone	VARCHAR(30)	N	Contact phone	
email	VARCHAR(120)	N	Contact email	
national_id	VARCHAR(30)	N	ID/passport	
postal_address	VARCHAR(255)	N	Mailing address	

17.2 Academic Structure
Academic Years
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Academic year record	PK
institution_id	BIGINT FK	Y	Institution	FK->institutions.id
name	VARCHAR(40)	Y	e.g. 2026/2027	UNIQUE
start_date	DATE	Y	Academic year start	
end_date	DATE	Y	Academic year end	
status	ENUM(planning,active,closed)	Y	Lifecycle state	

Semesters
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Semester/term record	PK
academic_year_id	BIGINT FK	Y	Parent academic year	FK->academic_years.id
name	VARCHAR(60)	Y	Semester/term name	
sequence_no	INT	Y	Display order	
start_date	DATE	Y	Start date	
end_date	DATE	Y	End date	
exam_start_date	DATE	N	Exam period start	
exam_end_date	DATE	N	Exam period end	
status	ENUM(planning,active,closed)	Y	Lifecycle state	

Programmes
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Programme record	PK
department_id	BIGINT FK	Y	Owning department	FK->departments.id
name	VARCHAR(150)	Y	Programme name	
code	VARCHAR(30)	Y	Programme code	UNIQUE
credential	ENUM(certificate,diploma,higher_diploma,short_course)	Y	Award type	
duration_months	INT	Y	Programme duration	
delivery_mode	ENUM(full_time,part_time,blended,online)	Y	Study mode	
regulatory_notes	TEXT	N	Accreditation/approval notes	
status	ENUM(active,inactive)	Y	Programme status	

Programme Intakes
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Intake record	PK
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
campus_id	BIGINT FK	Y	Campus	FK->campuses.id
intake_name	VARCHAR(80)	Y	e.g. May 2026	
application_open_date	DATE	N	Applications open	
application_close_date	DATE	N	Applications close	
start_date	DATE	Y	Teaching start date	
capacity	INT	N	Planned seats	
status	ENUM(open,closed,in_progress,completed)	Y	Intake status	

Curriculum Versions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Curriculum version record	PK
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
version_name	VARCHAR(80)	Y	Version label	
effective_from	DATE	Y	Start of use	
effective_to	DATE	N	End of use	
approval_status	ENUM(draft,approved,retired)	Y	Approval state	
notes	TEXT	N	Version notes	

Courses
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Course/module record	PK
curriculum_version_id	BIGINT FK	Y	Curriculum version	FK->curriculum_versions.id
code	VARCHAR(30)	Y	Course code	UNIQUE
title	VARCHAR(180)	Y	Course title	
description	TEXT	N	Course overview	
credit_hours	DECIMAL(5,2)	Y	Credit/contact hours	
theory_hours	DECIMAL(5,2)	N	Theory hours	
practical_hours	DECIMAL(5,2)	N	Practical/clinical hours	
semester_no	INT	Y	Recommended semester	
is_core	BOOLEAN	Y	Core or elective	

Course Prerequisites
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Prerequisite mapping	PK
course_id	BIGINT FK	Y	Target course	FK->courses.id
prerequisite_course_id	BIGINT FK	Y	Required course	FK->courses.id
rule_type	ENUM(pass,attempt,concurrent)	Y	Dependency rule	

17.3 Admissions & Student Records
Applications
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Admission application	PK
programme_intake_id	BIGINT FK	Y	Target intake	FK->programme_intakes.id
applicant_user_id	BIGINT FK	N	Applicant account	FK->users.id
application_no	VARCHAR(40)	Y	Application reference	UNIQUE
first_name	VARCHAR(80)	Y	Applicant first name	
last_name	VARCHAR(80)	Y	Applicant last name	
phone	VARCHAR(30)	N	Contact phone	
email	VARCHAR(120)	N	Contact email	
gender	ENUM(male,female,other)	N	Gender	
date_of_birth	DATE	N	DOB	
entry_qualification	VARCHAR(150)	N	KCSE/other qualification	
application_status	ENUM(draft,submitted,under_review,offered,accepted,rejected)	Y	Admission stage	
submitted_at	DATETIME	N	Submission timestamp	
reviewed_by	BIGINT FK	N	Staff reviewer	FK->staff.id

Students
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Student master record	PK
user_id	BIGINT FK	N	Portal account	FK->users.id
campus_id	BIGINT FK	Y	Home campus	FK->campuses.id
guardian_id	BIGINT FK	N	Primary guardian/sponsor	FK->guardians.id
student_no	VARCHAR(40)	Y	Admission/registration no.	UNIQUE
first_name	VARCHAR(80)	Y	First name	
middle_name	VARCHAR(80)	N	Middle name	
last_name	VARCHAR(80)	Y	Last name	
gender	ENUM(male,female,other)	N	Gender	
date_of_birth	DATE	N	DOB	
nationality	VARCHAR(80)	N	Nationality	
national_id	VARCHAR(30)	N	ID/passport	
phone	VARCHAR(30)	N	Student phone	
email	VARCHAR(120)	N	Student email	
county	VARCHAR(80)	N	Home county	
kcse_index_no	VARCHAR(40)	N	Entry credential ref	
medical_notes	TEXT	N	Non-sensitive operational notes only	
admission_date	DATE	N	Date admitted	
status	ENUM(applicant,active,deferred,graduated,suspended,withdrawn,alumni)	Y	Student lifecycle	

Student Documents
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Document record	PK
student_id	BIGINT FK	Y	Student	FK->students.id
document_type	VARCHAR(60)	Y	ID, KCSE cert, passport photo, etc.	
file_url	VARCHAR(255)	Y	Stored file path	
issued_date	DATE	N	Document issue date	
expiry_date	DATE	N	Document expiry date	
verification_status	ENUM(pending,verified,rejected)	Y	Verification state	
uploaded_by	BIGINT FK	N	Uploader account	FK->users.id

Enrollments
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Enrollment record	PK
student_id	BIGINT FK	Y	Student	FK->students.id
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
programme_intake_id	BIGINT FK	Y	Intake	FK->programme_intakes.id
current_semester_id	BIGINT FK	N	Current semester	FK->semesters.id
admission_type	ENUM(regular,transfer,upgrade,bridging)	Y	Admission type	
study_mode	ENUM(full_time,part_time,blended,online)	Y	Current mode	
cohort_name	VARCHAR(60)	N	Batch/cohort name	
status	ENUM(active,completed,deferred,withdrawn,suspended)	Y	Enrollment status	
graduation_date	DATE	N	Graduation/completion date	

17.4 Teaching & Learning
Class Groups
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Class/cohort group	PK
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
semester_id	BIGINT FK	Y	Semester	FK->semesters.id
name	VARCHAR(100)	Y	Class name	
year_of_study	INT	Y	Year level	
capacity	INT	N	Learner capacity	
class_teacher_id	BIGINT FK	N	Assigned lecturer/tutor	FK->staff.id
status	ENUM(active,archived)	Y	Class status	

Class Group Students
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Membership mapping	PK
class_group_id	BIGINT FK	Y	Class group	FK->class_groups.id
student_id	BIGINT FK	Y	Student	FK->students.id
joined_on	DATE	N	Join date	
status	ENUM(active,left)	Y	Membership state	

Rooms
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Room/lab record	PK
campus_id	BIGINT FK	Y	Campus	FK->campuses.id
name	VARCHAR(80)	Y	Room/lab name	
room_type	ENUM(classroom,lab,library,office,simulation_lab)	Y	Room type	
capacity	INT	N	Seating capacity	
building	VARCHAR(80)	N	Building/block	
status	ENUM(active,maintenance,inactive)	Y	Availability state	

Class Sessions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Scheduled lesson/session	PK
class_group_id	BIGINT FK	Y	Class group	FK->class_groups.id
course_id	BIGINT FK	Y	Course	FK->courses.id
lecturer_id	BIGINT FK	Y	Staff/lecturer	FK->staff.id
room_id	BIGINT FK	N	Assigned room	FK->rooms.id
session_type	ENUM(lecture,lab,clinical,tutorial,online)	Y	Session type	
session_date	DATE	Y	Date	
start_time	TIME	Y	Start time	
end_time	TIME	Y	End time	
lesson_topic	VARCHAR(180)	N	Topic/title	
lesson_notes	TEXT	N	Plan/summary	
status	ENUM(scheduled,completed,cancelled,rescheduled)	Y	Session state	

Attendance Records
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Attendance record	PK
class_session_id	BIGINT FK	Y	Session	FK->class_sessions.id
student_id	BIGINT FK	Y	Student	FK->students.id
status	ENUM(present,absent,late,excused)	Y	Attendance status	
marked_by	BIGINT FK	N	Marker account	FK->users.id
marked_at	DATETIME	N	Marked timestamp	
remarks	VARCHAR(255)	N	Short note	

Assignments
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Assignment/activity	PK
course_id	BIGINT FK	Y	Course	FK->courses.id
class_group_id	BIGINT FK	Y	Class group	FK->class_groups.id
created_by_staff_id	BIGINT FK	Y	Lecturer	FK->staff.id
title	VARCHAR(180)	Y	Assignment title	
description	TEXT	N	Instructions	
due_at	DATETIME	N	Deadline	
max_score	DECIMAL(5,2)	Y	Maximum score	
submission_type	ENUM(file,text,quiz,practical)	Y	Submission mode	
status	ENUM(draft,published,closed)	Y	Availability state	

Assignment Submissions
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Submission record	PK
assignment_id	BIGINT FK	Y	Assignment	FK->assignments.id
student_id	BIGINT FK	Y	Student	FK->students.id
submitted_at	DATETIME	N	Submission time	
submission_text	LONGTEXT	N	Text answer	
file_url	VARCHAR(255)	N	Attachment path	
score	DECIMAL(5,2)	N	Marked score	
feedback	TEXT	N	Lecturer feedback	
status	ENUM(draft,submitted,late,graded,returned)	Y	Submission state	

17.5 Examinations
Exams
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Exam event	PK
semester_id	BIGINT FK	Y	Semester	FK->semesters.id
course_id	BIGINT FK	Y	Course	FK->courses.id
class_group_id	BIGINT FK	Y	Class group	FK->class_groups.id
exam_type	ENUM(cat,midterm,final,practical,osce,supplementary,special)	Y	Exam type	
title	VARCHAR(180)	Y	Exam title	
exam_date	DATE	Y	Exam date	
start_time	TIME	N	Start time	
end_time	TIME	N	End time	
venue_room_id	BIGINT FK	N	Venue	FK->rooms.id
max_score	DECIMAL(5,2)	Y	Maximum score	
weight_percent	DECIMAL(5,2)	Y	Contribution to final grade	
status	ENUM(draft,published,completed,approved)	Y	Exam stage	

Exam Results
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Exam score	PK
exam_id	BIGINT FK	Y	Exam	FK->exams.id
student_id	BIGINT FK	Y	Student	FK->students.id
score	DECIMAL(5,2)	N	Raw score	
grade	VARCHAR(10)	N	Grade symbol	
remarks	VARCHAR(120)	N	Pass/fail/withheld	
entered_by	BIGINT FK	N	Marks entry officer	FK->users.id
approved_by	BIGINT FK	N	Approver account	FK->users.id
approved_at	DATETIME	N	Approval timestamp	

Grading Scales
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Grade band	PK
institution_id	BIGINT FK	Y	Institution	FK->institutions.id
name	VARCHAR(80)	Y	Scale name	
min_score	DECIMAL(5,2)	Y	Lower bound	
max_score	DECIMAL(5,2)	Y	Upper bound	
grade	VARCHAR(10)	Y	Grade symbol	
points	DECIMAL(4,2)	N	GPA points	
remarks	VARCHAR(80)	N	Pass/fail/classification	

17.6 Finance
Fee Structures
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Fee structure header	PK
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
semester_id	BIGINT FK	N	Specific semester	FK->semesters.id
name	VARCHAR(120)	Y	Structure label	
currency_code	CHAR(3)	Y	KES by default	
is_mandatory	BOOLEAN	Y	Mandatory structure flag	
effective_from	DATE	Y	Effective start	
effective_to	DATE	N	Effective end	
status	ENUM(draft,active,retired)	Y	Lifecycle state	

Fee Structure Items
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Fee line item	PK
fee_structure_id	BIGINT FK	Y	Parent structure	FK->fee_structures.id
item_code	VARCHAR(40)	Y	Fee item code	
item_name	VARCHAR(120)	Y	Tuition, exam, hostel, etc.	
amount	DECIMAL(12,2)	Y	Charge amount	
billing_frequency	ENUM(one_off,semester,annual,monthly)	Y	Charge cycle	
sort_order	INT	Y	Display order	

Invoices
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Student invoice	PK
student_id	BIGINT FK	Y	Student	FK->students.id
enrollment_id	BIGINT FK	Y	Enrollment	FK->enrollments.id
invoice_no	VARCHAR(40)	Y	Invoice number	UNIQUE
invoice_date	DATE	Y	Invoice date	
due_date	DATE	N	Due date	
billing_period_label	VARCHAR(60)	N	Semester/term billing period	
total_amount	DECIMAL(12,2)	Y	Gross charge	
discount_amount	DECIMAL(12,2)	Y	Discount total	
paid_amount	DECIMAL(12,2)	Y	Amount settled	
balance_amount	DECIMAL(12,2)	Y	Outstanding balance	
status	ENUM(draft,issued,part_paid,paid,overdue,cancelled)	Y	Invoice state	

Invoice Items
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Invoice line item	PK
invoice_id	BIGINT FK	Y	Invoice	FK->invoices.id
fee_structure_item_id	BIGINT FK	N	Source fee item	FK->fee_structure_items.id
description	VARCHAR(180)	Y	Charge description	
quantity	DECIMAL(8,2)	Y	Quantity	
unit_amount	DECIMAL(12,2)	Y	Rate	
line_total	DECIMAL(12,2)	Y	Line value	

Payments
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Payment receipt	PK
student_id	BIGINT FK	Y	Student	FK->students.id
payment_ref	VARCHAR(60)	Y	Receipt/transaction ref	UNIQUE
payment_date	DATETIME	Y	Posting date/time	
payment_method	ENUM(cash,bank,mpesa,card,sponsor,adjustment)	Y	Collection channel	
payer_name	VARCHAR(150)	N	Person/sponsor who paid	
amount	DECIMAL(12,2)	Y	Amount received	
currency_code	CHAR(3)	Y	KES by default	
bank_name	VARCHAR(120)	N	Bank/channel	
external_txn_no	VARCHAR(80)	N	MPesa/bank txn ref	
status	ENUM(pending,confirmed,reversed)	Y	Payment status	
received_by_user_id	BIGINT FK	N	Cashier/finance user	FK->users.id

Payment Allocations
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Allocation record	PK
payment_id	BIGINT FK	Y	Payment	FK->payments.id
invoice_id	BIGINT FK	Y	Invoice	FK->invoices.id
allocated_amount	DECIMAL(12,2)	Y	Amount applied	
allocation_date	DATETIME	Y	Allocation timestamp	

17.7 Clinical Training
Clinical Sites
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Clinical training site	PK
campus_id	BIGINT FK	Y	Owning/linked campus	FK->campuses.id
name	VARCHAR(150)	Y	Hospital/site name	
site_type	ENUM(hospital,clinic,lab,community,simulation)	Y	Site category	
county	VARCHAR(80)	N	County	
contact_person	VARCHAR(150)	N	Site contact	
phone	VARCHAR(30)	N	Phone	
email	VARCHAR(120)	N	Email	
status	ENUM(active,inactive)	Y	Site status	

Clinical Rotations
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Rotation plan	PK
programme_id	BIGINT FK	Y	Programme	FK->programmes.id
course_id	BIGINT FK	N	Linked practical course	FK->courses.id
name	VARCHAR(120)	Y	Rotation name	
required_hours	DECIMAL(6,2)	Y	Minimum hours	
evaluation_template	VARCHAR(120)	N	Assessment format	
status	ENUM(active,inactive)	Y	Rotation status	

Student Clinical Rotations
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Student rotation assignment	PK
student_id	BIGINT FK	Y	Student	FK->students.id
clinical_rotation_id	BIGINT FK	Y	Rotation	FK->clinical_rotations.id
clinical_site_id	BIGINT FK	Y	Site	FK->clinical_sites.id
supervisor_staff_id	BIGINT FK	N	Internal supervisor	FK->staff.id
start_date	DATE	Y	Start date	
end_date	DATE	Y	End date	
hours_completed	DECIMAL(6,2)	Y	Hours completed	
score	DECIMAL(5,2)	N	Practical score	
status	ENUM(planned,active,completed,failed)	Y	Rotation state	

17.8 Communication, Alerts & Governance
Announcements
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Notice/announcement	PK
campus_id	BIGINT FK	N	Campus scope	FK->campuses.id
audience_type	ENUM(all,students,staff,guardians,class_group)	Y	Audience target	
class_group_id	BIGINT FK	N	Optional class scope	FK->class_groups.id
title	VARCHAR(180)	Y	Announcement title	
body	TEXT	Y	Announcement content	
publish_at	DATETIME	Y	Publish time	
expires_at	DATETIME	N	Expiry time	
created_by_user_id	BIGINT FK	Y	Author	FK->users.id
status	ENUM(draft,published,archived)	Y	Announcement status	

Discussion Threads
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Course/class discussion	PK
course_id	BIGINT FK	N	Course scope	FK->courses.id
class_group_id	BIGINT FK	N	Class scope	FK->class_groups.id
created_by_user_id	BIGINT FK	Y	Thread author	FK->users.id
title	VARCHAR(180)	Y	Thread title	
is_locked	BOOLEAN	Y	Reply lock	
created_at	DATETIME	Y	Created timestamp	

Discussion Messages
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Discussion reply/message	PK
thread_id	BIGINT FK	Y	Parent thread	FK->discussion_threads.id
sender_user_id	BIGINT FK	Y	Sender	FK->users.id
message_body	LONGTEXT	Y	Message content	
attachment_url	VARCHAR(255)	N	Optional attachment	
created_at	DATETIME	Y	Created timestamp	
edited_at	DATETIME	N	Edited timestamp	

Notifications
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Notification record	PK
user_id	BIGINT FK	Y	Recipient	FK->users.id
channel	ENUM(in_app,email,sms,push)	Y	Delivery channel	
title	VARCHAR(180)	Y	Notification title	
body	TEXT	Y	Notification content	
reference_type	VARCHAR(60)	N	Linked module/entity	
reference_id	BIGINT	N	Linked entity id	
status	ENUM(queued,sent,read,failed)	Y	Delivery status	
sent_at	DATETIME	N	Sent timestamp	
read_at	DATETIME	N	Read timestamp	

Audit Logs
Field	Type	Req.	Description	Key/Relationship
id	BIGINT PK	Y	Audit log entry	PK
user_id	BIGINT FK	N	Actor account	FK->users.id
module	VARCHAR(60)	Y	Functional module	
action	VARCHAR(80)	Y	create/update/delete/login/etc	
entity_type	VARCHAR(80)	N	Affected entity/table	
entity_id	BIGINT	N	Affected record id	
ip_address	VARCHAR(45)	N	IPv4/IPv6	
user_agent	VARCHAR(255)	N	Device/browser	
old_values_json	JSON	N	Before-state payload	
new_values_json	JSON	N	After-state payload	
created_at	DATETIME	Y	Timestamp	

18. Optional Expansion Tables
Optional Table Set	Use Case
library_books / library_loans	Library inventory and borrowing
hostel_blocks / hostel_rooms / hostel_allocations	Accommodation management
inventory_items / stock_movements	Stores and lab consumables
transport_routes / transport_assignments	Optional transport management
support_tickets	ICT/helpdesk workflow
alumni / alumni_contacts	Post-graduation engagement
integration_webhooks	External service callbacks such as payment confirmations

19. Required Indexing Suggestions
Table	Recommended Indexes
users	UNIQUE(email), UNIQUE(username), INDEX(institution_id, campus_id, status)
students	UNIQUE(student_no), INDEX(campus_id, status), INDEX(last_name, first_name)
applications	UNIQUE(application_no), INDEX(programme_intake_id, application_status), INDEX(submitted_at)
enrollments	INDEX(student_id, status), INDEX(programme_id, programme_intake_id)
class_sessions	INDEX(class_group_id, session_date), INDEX(lecturer_id, session_date), INDEX(room_id, session_date)
attendance_records	UNIQUE(class_session_id, student_id), INDEX(student_id, status)
exams	INDEX(semester_id, course_id, class_group_id), INDEX(exam_date, status)
exam_results	UNIQUE(exam_id, student_id), INDEX(student_id, grade)
invoices	UNIQUE(invoice_no), INDEX(student_id, status), INDEX(due_date, status)
payments	UNIQUE(payment_ref), INDEX(student_id, payment_date), INDEX(external_txn_no)
payment_allocations	INDEX(payment_id), INDEX(invoice_id)
notifications	INDEX(user_id, status), INDEX(channel, status, sent_at)
audit_logs	INDEX(user_id, created_at), INDEX(module, created_at), INDEX(entity_type, entity_id)

20. API Domain Plan
API Area	Purpose
/api/auth/*	Login, logout, reset password, account verification, session checks
/api/public/*	Website pages, programmes, intakes, inquiries, admissions content
/api/applications/*	Application creation, document upload, review, offer handling
/api/students/*	Student profile, documents, enrollment, attendance, results
/api/academics/*	Programmes, courses, curriculum, classes, timetable, assignments
/api/exams/*	Exam setup, marks entry, moderation, approvals, transcripts
/api/finance/*	Fee structures, invoices, payments, statements, reconciliation
/api/clinical/*	Sites, rotations, practical logs, evaluations
/api/communication/*	Announcements, discussions, notifications
/api/reports/*	Dashboards, exports, filtered reports
/api/admin/*	Users, roles, permissions, settings, audit logs

21. Implementation Phases
Phase	Scope
Phase 1 - Foundation	Project setup, Docker, auth, RBAC, base layout, campuses, departments, users, roles, audit
Phase 2 - Website & Admissions	Public website, programme catalog, inquiry forms, online application, document upload, review workflow
Phase 3 - Student Records & Academics	Students, enrollments, curriculum, class groups, timetable, attendance, assignments
Phase 4 - Exams & Results	Exam setup, marks entry, grading scales, approvals, report cards, transcripts
Phase 5 - Finance	Fee structures, invoice generation, payments, allocations, statements, finance dashboards
Phase 6 - Clinical Training	Clinical sites, student rotations, supervisor tracking, practical evaluations
Phase 7 - Communication & Mobile	Announcements, discussions, notifications, mobile-ready endpoints
Phase 8 - Reporting & Hardening	Advanced analytics, exports, performance tuning, backups, UAT, deployment

22. Suggested MVP vs Phase 2+
Release	Recommended Contents
MVP	Website, admissions, users/roles, students, programmes, curriculum, classes, attendance, exams, finance, reports
Phase 2+	Library, hostel, inventory, alumni, transport, CRM, advanced integrations, full native mobile expansion

23. Deployment Notes
•	Use Docker Compose locally for app, database, and optionally phpMyAdmin/Adminer for inspection.
•	Separate environment variables for local, staging, and production.
•	Use object storage or managed file storage for uploaded documents.
•	Plan for daily database backups and weekly restore testing.
•	Enforce HTTPS and secure cookies in production.
•	Prepare a data import strategy for any legacy Excel or paper-based records.
24. Final Recommendation
Build the platform as one modular system instead of separate disconnected tools. For this college, the most important early wins are admissions, student records, curriculum, timetabling, exams, fees, and communication. Clinical placement should be included early because it is central to medical training operations.
The schema in this document provides a strong starting point for implementation in Next.js and MySQL. It is normalized enough for good reporting, but still practical for product delivery. A developer can now use this plan to create migrations, API contracts, dashboards, and release milestones.
