// DEVELOPMENT_GUIDE.md
# Development Guide - Medical College Management System

## Getting Started

### 1. Initial Setup
```bash
# Clone repository
git clone <repo-url>
cd medical-college-management

# Run setup script
bash setup.sh

# This will:
# - Install all npm dependencies
# - Create .env.local from .env.example
# - Display database setup instructions
```

### 2. Configure Environment
Edit `.env.local` with your settings:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=medical_college
NEXTAUTH_SECRET=generate-random-secret
JWT_SECRET=generate-random-secret
```

### 3. Database Setup
```bash
# Create database and import schema
mysql -u root -p < config/database.sql

# Or with password
mysql -u root -pYOUR_PASSWORD < config/database.sql
```

### 4. Start Development Server
```bash
npm run dev
```
Access at http://localhost:3000

## Project Architecture

### Authentication Flow
1. User submits login form → `/api/auth/login`
2. API validates credentials against database
3. Returns JWT access token + refresh token
4. Token stored in localStorage (frontend)
5. Protected routes checked via middleware.ts
6. Token verified on each API request

### Data Flow (Student Example)
1. **Component** displays student form
2. **Hook** (useStudents) manages state
3. **Service** (studentService) makes API call
4. **API Route** (/api/students) validates & queries DB
5. **Response** returned and displayed in component

### Folder Organization
- **Pages** = UI screens (in app/)
- **Components** = Reusable UI blocks (in src/components/)
- **Services** = API communication (in src/services/)
- **Hooks** = Logic extraction (in src/hooks/)
- **Types** = TypeScript definitions (in src/types/)
- **Utils** = Helper functions (in src/utils/)

## Common Development Tasks

### Adding a New Page
1. Create file: `app/(admin)/my-feature/page.tsx`
2. Add navigation link to layout
3. Create any needed components in `src/components/`
4. Add styles using Tailwind CSS classes

### Adding an API Endpoint
1. Create file: `app/api/resource/route.ts`
2. Export `GET`, `POST`, `PUT`, `DELETE` as needed
3. Use `createApiResponse()` and `createApiError()` helpers
4. Add type definitions in `src/types/`

### Adding a Service
1. Create file: `src/services/my-service.ts`
2. Export functions for API operations
3. Use axios for HTTP requests
4. Handle errors gracefully
5. Return typed responses

### Adding a Hook
1. Create file: `src/hooks/useMyFeature.ts`
2. Manage state with useState
3. Use callbacks for operations
4. Return state and functions
5. Use in components for data management

### Adding a Type
1. Create/edit file: `src/types/domain.types.ts`
2. Export interfaces for all entities
3. Use in services, API routes, and components
4. Keep types DRY and reusable

## Styling

### Using Tailwind CSS
- Prefer utility classes over custom CSS
- Use responsive prefixes: `md:`, `lg:`, etc.
- Use color palette: `bg-blue-600`, `text-gray-900`, etc.
- Reference tailwind.config.ts for custom theme

### Custom Styles
- Add global styles to `app/globals.css`
- Component-specific styles use `className` prop
- Avoid inline styles except for dynamic values

## Testing

### Running Tests (when configured)
```bash
npm test
```

### Manual Testing Checklist
- [ ] Login/logout functionality
- [ ] Create, read, update, delete operations
- [ ] Form validation
- [ ] Error handling
- [ ] Mobile responsiveness
- [ ] Navigation between pages

## Debugging

### Common Issues

**"Module not found" error**
- Check import path matches file location
- Verify path aliases in tsconfig.json
- Clear .next folder: `rm -rf .next`

**Database connection error**
- Verify MySQL is running
- Check .env.local credentials
- Test connection: `mysql -u root -p`

**TypeScript errors**
- Run: `npm run type-check`
- Ensure all imports are typed
- Check src/types/ for needed types

**Styles not applying**
- Restart dev server
- Clear browser cache
- Rebuild Tailwind: `npm run build`

## Performance Tips

1. **Code Splitting**: Pages auto-split by Next.js
2. **Image Optimization**: Use next/image for images
3. **API Optimization**: Implement pagination, filtering
4. **Caching**: Use browser cache headers
5. **Bundle Size**: Avoid importing unused libraries

## Security Considerations

1. **Never commit .env.local** - already in .gitignore
2. **Validate inputs** on both frontend and backend
3. **Use HTTPS** in production
4. **Hash passwords** with bcryptjs before storing
5. **Verify JWT tokens** on protected routes
6. **Sanitize database queries** (use parameterized queries)
7. **Rate limit** API endpoints

## Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Manual Deployment
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables (Production)
- Set all required variables in hosting platform
- Use strong secrets for JWT and database
- Enable HTTPS only
- Use environment-specific databases

## Code Style

### Naming Conventions
- Components: PascalCase (`StudentForm.tsx`)
- Pages: kebab-case (folders), index in filename
- Functions: camelCase (`getStudents()`)
- Constants: UPPER_SNAKE_CASE (`API_URL`)
- Types: PascalCase (`UserRole`, `Student`)

### File Organization
- Keep files under 500 lines
- One component per file (usually)
- Group related utilities together
- Separate concerns clearly

### Comments
- Add JSDoc for functions
- Explain "why" not "what"
- Keep comments up to date
- Remove debug comments before commit

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/student-management

# Make changes and commit
git add .
git commit -m "feat: add student management"

# Push branch
git push origin feature/student-management

# Create pull request and merge
```

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start prod server
npm run lint             # Run ESLint
npm run type-check       # TypeScript check
npm run format           # Format code with Prettier

# Database
mysql -u root -p < config/database.sql    # Import schema
mysql -u root medical_college              # Connect to DB

# Docker
docker-compose up                 # Start services
docker-compose down               # Stop services
docker-compose logs -f app        # View logs
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Hook Form](https://react-hook-form.com/)
- [TanStack Table](https://tanstack.com/table/v8/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## Support

For questions or issues:
1. Check existing documentation
2. Search project issues
3. Review similar implementations
4. Contact development team
