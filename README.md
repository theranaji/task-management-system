# Task Management System

A complete full-stack task management application built with Node.js, TypeScript, Next.js, and Prisma.

## Features

### Backend (Node.js + TypeScript + Prisma)
- **JWT Authentication** with access and refresh tokens
- **User Registration & Login** with bcrypt password hashing
- **CRUD Operations** for tasks (Create, Read, Update, Delete)
- **Pagination, Filtering & Search** for task lists
- **SQLite Database** with Prisma ORM
- **Security** with Helmet and CORS
- **TypeScript** throughout the backend

### Frontend (Next.js + TypeScript)
- **Responsive Design** works on desktop and mobile
- **Authentication Pages** (Login/Register) with error handling
- **Task Dashboard** with clean, minimal UI
- **Task Management** - Add, edit, delete, and toggle completion
- **Token Management** with localStorage
- **Error Handling** and user feedback

## Tech Stack

- **Backend**: Node.js, TypeScript, Express, Prisma, SQLite, JWT, bcrypt
- **Frontend**: Next.js, React, TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT with refresh tokens

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/theranaji/task-management-system.git
   cd task-management-system
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Backend runs on `http://localhost:3001`

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout

### Tasks
- `GET /tasks` - Get tasks (with pagination, filtering, search)
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get single task
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `PATCH /tasks/:id/toggle` - Toggle task completion

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=3001
```

## Database Schema

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  tasks     Task[]
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model RefreshToken {
  id        String   @id @default(cuid())
  token     String   @unique
  userId    String
  expiresAt DateTime
  createdAt DateTime @default(now())
}
```

## Usage

1. **Register** a new account or **Login** with existing credentials
2. **Add tasks** using the input field and "Add Task" button
3. **Toggle completion** by clicking the "Complete/Undo" button
4. **Delete tasks** using the red "Delete" button
5. **Logout** when finished

## Security Features

- Password hashing with bcrypt
- JWT access tokens (15 minutes)
- JWT refresh tokens (7 days)
- CORS protection
- Helmet security headers
- Input validation and sanitization

## License

MIT License