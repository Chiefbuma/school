# Medical College Management System

A comprehensive Next.js 14 full-stack application for managing medical college operations including admissions, academic affairs, finance, clinical placements, and student services.

## Features

- **Public Website**: Marketing pages, admissions funnel, programme catalog
- **Admin Portal**: Dashboard with analytics, user management, system settings
- **Student Portal**: Profile, fees, results, timetable, attendance, announcements
- **Staff Portal**: Teaching load, attendance marking, grade entry
- **Finance Module**: Fee management, invoicing, payment tracking, reports
- **Academics Module**: Curriculum, classes, timetable, examinations
- **Clinical Module**: Teaching hospitals, placements, supervision, logbooks
- **HR Module**: Staff profiles, contracts, leave management
- **Library Module**: Book catalog, borrowing system
- **Hostel Module**: Room allocation, occupancy management

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, ShadCN UI
- **Backend**: Next.js API Routes, Node.js
- **Database**: MySQL 8.0
- **Authentication**: NextAuth.js, JWT, bcryptjs
- **UI Components**: ShadCN UI, Radix UI, Lucide Icons
- **Forms**: React Hook Form, Zod validation
- **Tables**: TanStack Table v8
- **Charts**: Recharts
- **Utilities**: date-fns, exceljs, axios

## Project Structure

```
├── app/
│   ├── (public)/           # Public-facing pages
│   │   ├── page/           # Landing page, programs, admissions
│   │   └── layout/         # Public layout
│   ├── (admin)/            # Admin portal routes
│   │   ├── dashboard/      # Admin dashboard
│   │   ├── students/       # Student management
│   │   ├── staff/          # Staff management
│   │   ├── finance/        # Finance management
│   │   ├── academics/      # Academic management
│   │   ├── examinations/   # Exam management
│   │   ├── clinical/       # Clinical management
│   │   └── settings/       # System settings
│   └── api/                # API routes
│       ├── auth/           # Authentication endpoints
│       ├── students/       # Student API
│       ├── finance/        # Finance API
│       └── academics/      # Academic API
├── src/
│   ├── components/         # Reusable React components
│   │   ├── ui/             # ShadCN UI components
│   │   ├── layouts/        # Layout components
│   │   ├── forms/          # Form components
│   │   └── dashboard/      # Dashboard components
│   ├── types/              # TypeScript types & interfaces
│   ├── services/           # API client services
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── lib/                # Library utilities (auth, db, etc.)
├── config/                 # Configuration files
├── public/                 # Static assets
└── prisma/                 # Database schema (optional)
```

## Installation

1. Clone the repository
```bash
git clone <repo-url>
cd medical-college-management
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. Set up database
```bash
# Create MySQL database
mysql -u root -p -e "CREATE DATABASE medical_college;"

# Run migrations (if using Prisma)
npx prisma migrate dev
```

5. Start development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Token refresh

### Students
- `GET /api/students` - List all students
- `GET /api/students/[id]` - Get student details
- `POST /api/students` - Create new student
- `PUT /api/students/[id]` - Update student
- `DELETE /api/students/[id]` - Delete student

### Finance
- `GET /api/finance/invoices` - List invoices
- `GET /api/finance/invoices/[id]` - Get invoice details
- `POST /api/finance/payments` - Record payment
- `GET /api/finance/reports` - Finance reports

### Academics
- `GET /api/academics/programmes` - List programmes
- `GET /api/academics/courses` - List courses
- `POST /api/academics/results` - Post grades

## Database Schema

See `blueprint.md` for comprehensive database schema and entity relationships.

## Development Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript compiler
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests and linting
4. Submit a pull request

## License

MIT

## Support

For issues and questions, please contact the development team.
