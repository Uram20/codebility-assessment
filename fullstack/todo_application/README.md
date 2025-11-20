# Todo Application with Authentication

A full-stack todo application built with Next.js 14, featuring authentication and data persistence.

## Features

- ✅ User authentication (sign up, sign in, sign out)
- ✅ Create, read, update, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Data persistence using JSON files
- ✅ Protected routes (middleware-based)
- ✅ Responsive design
- ✅ Loading states and error handling
- ✅ TypeScript support

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Authentication**: NextAuth.js v5
- **Styling**: Tailwind CSS
- **Data Storage**: JSON files (file-based database)
- **Password Hashing**: bcryptjs

## Installation

1. **Install dependencies**:
   ```cmd
   npm install
   ```

2. **Install additional packages**:
   ```cmd
   npm install
   ```

3. **Environment Setup**:
   A `.env.local` file has been created. Generate a secure secret:
   ```cmd
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   
   Then update `.env.local` with your generated secret:
   ```env
   NEXTAUTH_SECRET=your-generated-secret-here
   NEXTAUTH_URL=http://localhost:3000
   ```

## Getting Started

1. **Start the development server**:
   ```cmd
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

1. **Sign Up**: Create a new account with your email, name, and password
2. **Sign In**: Log in with your credentials
3. **Manage Todos**:
   - Add new todos using the input form
   - Check/uncheck todos to mark them complete
   - Delete todos you no longer need
   - View creation dates and statistics

## Project Structure

```
todo_application/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # NextAuth API routes
│   │   ├── register/route.ts             # User registration
│   │   └── todos/
│   │       ├── route.ts                  # GET/POST todos
│   │       └── [id]/route.ts             # PATCH/DELETE todo
│   ├── signin/page.tsx                   # Sign in page
│   ├── signup/page.tsx                   # Sign up page
│   ├── todos/page.tsx                    # Main todo list (protected)
│   ├── layout.tsx                        # Root layout
│   └── page.tsx                          # Home page
├── components/
│   └── SessionProvider.tsx               # Auth session provider
├── lib/
│   └── db.ts                             # Database utilities
├── types/
│   └── next-auth.d.ts                    # NextAuth type definitions
├── data/                                 # JSON data storage (created at runtime)
│   ├── users.json
│   └── todos.json
├── auth.ts                               # NextAuth configuration
└── middleware.ts                         # Route protection
```

## API Endpoints

### Authentication
- `POST /api/register` - Create new user account
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/signout` - Sign out

### Todos (Protected)
- `GET /api/todos` - Get all user's todos
- `POST /api/todos` - Create new todo
- `PATCH /api/todos/[id]` - Update todo
- `DELETE /api/todos/[id]` - Delete todo

## Architecture Decisions

### Edge Runtime Compatibility
- **Middleware runs in Edge Runtime** for better performance
- **API routes use Node.js runtime** (`export const runtime = "nodejs"`) to support file system operations
- **Dynamic imports** in auth configuration to avoid Edge Runtime limitations
- **Cookie-based session checking** in middleware (Edge-compatible)

### Authentication
- **NextAuth.js v5** for modern, secure authentication
- **Credentials provider** for email/password authentication
- **bcryptjs** for secure password hashing
- **Lightweight middleware** for route protection

### Data Persistence
- **JSON files** for simplicity and no database setup
- Stored in `data/` directory (created automatically)
- Suitable for development and small-scale applications
- Can be easily migrated to a database (e.g., PostgreSQL, MongoDB)

### UI/UX
- **Tailwind CSS** for modern, responsive design
- **Loading states** for better user feedback
- **Error handling** with user-friendly messages
- **Optimistic updates** for smooth interactions

## Security Features

- Password hashing with bcrypt (10 rounds)
- Protected API routes (authentication required)
- Protected pages (middleware-based)
- Session-based authentication
- CSRF protection (built into NextAuth)

## Trade-offs

1. **JSON Files vs Database**:
   - ✅ Pros: Simple setup, no database configuration
   - ❌ Cons: Not suitable for production, limited scalability
   - 💡 Migration path: Easy to switch to Prisma + PostgreSQL

2. **File-based Storage**:
   - ✅ Pros: Works immediately, portable
   - ❌ Cons: Concurrent writes may cause issues
   - 💡 Recommendation: Use a database for production

3. **Credentials Authentication**:
   - ✅ Pros: Simple, no OAuth setup needed
   - ❌ Cons: Users must create accounts
   - 💡 Future: Add OAuth providers (Google, GitHub)

## Future Enhancements

- [ ] Add OAuth providers (Google, GitHub)
- [ ] Migrate to database (Prisma + PostgreSQL)
- [ ] Add todo categories/tags
- [ ] Add due dates and priorities
- [ ] Add todo sharing between users
- [ ] Add dark mode toggle
- [ ] Add unit and integration tests
- [ ] Add todo search and filtering

## Development Notes

- Built with Next.js 14 App Router
- TypeScript for type safety
- Server and Client Components architecture
- Modern React patterns (hooks, async components)
- Tailwind CSS for utility-first styling
