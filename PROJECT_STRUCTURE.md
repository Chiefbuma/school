# Project Structure Documentation

## Directory Overview

```
medical-college-management/
├── app/                          # Next.js 14 App Router
│   ├── (public)/                 # Public-facing pages
│   │   ├── page.tsx              # Homepage
│   │   ├── layout.tsx            # Public layout wrapper
│   │   └── ...other pages        # Programmes, admissions, contact, etc.
│   ├── (admin)/                  # Protected admin routes
│   │   ├── dashboard/            # Admin dashboard
│   │   ├── students/             # Student management
│   │   ├── staff/                # Staff management
│   │   ├── finance/              # Finance & billing
│   │   ├── academics/            # Academic programs & courses
│   │   ├── examinations/         # Exam management
│   │   ├── clinical/             # Clinical placement management
│   │   ├── settings/             # System settings
│   │   └── layout.tsx            # Admin layout wrapper
│   ├── api/                      # Next.js API routes (Backend)
│   │   ├── auth/
│   │   │   └── login/            # POST /api/auth/login
│   │   ├── students/             # Student CRUD endpoints
│   │   ├── finance/              # Finance endpoints
│   │   └── academics/            # Academic endpoints
│   ├── layout.tsx                # Root layout component
│   └── globals.css               # Global styles
│
├── src/                          # Source code directory
│   ├── components/               # Reusable React components
│   │   ├── ui/                   # ShadCN UI components
│   │   ├── layouts/              # Layout components
│   │   ├── forms/                # Reusable form components
│   │   └── dashboard/            # Dashboard-specific components
│   ├── types/                    # TypeScript types & interfaces
│   │   ├── auth.types.ts         # Authentication types
│   │   ├── student.types.ts      # Student types
│   │   ├── finance.types.ts      # Finance types
│   │   ├── academic.types.ts     # Academic types
│   │   └── api.types.ts          # API request/response types
│   ├── services/                 # API client services
│   │   ├── student.service.ts    # Student API client
│   │   ├── finance.service.ts    # Finance API client
│   │   └── academic.service.ts   # Academic API client
│   ├── hooks/                    # Custom React hooks
│   │   └── useStudents.ts        # Student data hook
│   ├── utils/                    # Utility functions
│   │   └── helpers.ts            # Helper functions
│   └── lib/                      # Library utilities
│       ├── db.ts                 # Database connection pool
│       └── auth.ts               # Authentication utilities
│
├── config/                       # Configuration files
│   └── database.sql              # MySQL database schema
│
├── public/                       # Static assets
│   └── uploads/                  # File upload directory
│
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment (gitignored)
├── .gitignore                    # Git ignore rules
├── .eslintrc.json                # ESLint configuration
├── .prettierrc                   # Prettier configuration
├── next.config.js                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── postcss.config.js             # PostCSS configuration
├── package.json                  # Node dependencies
├── Dockerfile                    # Docker image definition
├── docker-compose.yml            # Docker Compose setup
├── middleware.ts                 # Next.js middleware (auth checks)
├── README.md                     # Project documentation
├── blueprint.md                  # Business requirements
└── setup.sh                      # Quick setup script
```

## Key Directories Explained

### app/
Next.js 14 App Router directory containing all pages and API routes.
- `(public)`: Public-facing pages without authentication
- `(admin)`: Protected pages requiring authentication
- `api/`: Backend API endpoints
- Static files like `globals.css` and root `layout.tsx`

### src/
Shared source code directory for reusable components and utilities.
- `components/`: React components organized by feature
- `types/`: TypeScript type definitions
- `services/`: API client services for frontend consumption
- `hooks/`: Custom React hooks for data management
- `utils/`: Helper functions and utilities
- `lib/`: Library code (auth, database, etc.)

### config/
Configuration files for the application.
- `database.sql`: Complete MySQL schema

## Component Organization

### Frontend Components (src/components/)
- `ui/`: Base UI components (buttons, forms, tables)
- `layouts/`: Layout wrappers for different sections
- `forms/`: Domain-specific form components
- `dashboard/`: Dashboard widgets and charts

### Pages (app/[admin|public]/)
- Full-page components for each route
- Use layouts for common structure
- Import components from `src/components/`

### Services (src/services/)
- API client abstractions
- One service per major domain (students, finance, academics)
- Used by hooks and page components

### Hooks (src/hooks/)
- Custom React hooks for data fetching
- State management helpers
- Used in components for logic reuse

## API Route Pattern

All API routes follow RESTful conventions:
```
GET    /api/[resource]              # List all resources
POST   /api/[resource]              # Create new resource
GET    /api/[resource]/[id]         # Get specific resource
PUT    /api/[resource]/[id]         # Update resource
DELETE /api/[resource]/[id]         # Delete resource
```

## Environment Configuration

Key environment variables (see `.env.example`):
- Database credentials
- API URLs
- Authentication secrets
- Feature flags
- Mail/SMS configuration

## Asset Management

- `public/`: Static files (favicon, images, downloads)
- `public/uploads/`: User-uploaded files
- `public/documents/`: ePolicies, handbooks

## Development Workflow

1. Create type in `src/types/`
2. Add API route in `app/api/`
3. Create service in `src/services/`
4. Add hook in `src/hooks/` if needed
5. Create components in `src/components/`
6. Build page in `app/(public|admin)/`
7. Add styles in `app/globals.css` or Tailwind classes

## Build & Deployment

- Development: `npm run dev`
- Production build: `npm run build && npm start`
- Docker: `docker-compose up`

## Database

- MySQL 8.0 with schema in `config/database.sql`
- Connection pool in `src/lib/db.ts`
- Queried from API routes

For more details, see README.md and blueprint.md
