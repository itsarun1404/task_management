# Task Management – Backend API

REST API for a role-based task management system. **Admin** creates, assigns, edits and deletes tasks. A **User** (team member) can only see and update the status of tasks assigned to them.

## Tech Stack

| Area | Technology |

| Runtime | Node.js 20 (ES Modules) |
| Framework | Express 4 |
| Database | PostgreSQL 14+ |
| ORM | Sequelize 6 (`pg`, `pg-hstore`) |
| Auth | JWT (`jsonwebtoken`) + password hashing (`bcryptjs`) |
| Security | `helmet`, `cors`, `express-rate-limit` |

## Prerequisites

- Node.js 20+ (`node -v`)
- PostgreSQL running locally (`psql --version`)
- npm

## Setup

### 1. Install dependencies
```bash
cd Backend
npm install
```

### 2. Create the database
Using pgAdmin or psql:
```sql
CREATE DATABASE task_management_db;
```

### 3. Configure environment variables
Env files live in the `Environment/` folder. Copy the example and fill in your values:
```bash
cp Environment/.env.example Environment/.env.demo
```

| Variable | Description | Example |

| `PORT` | API port | `2002` |
| `DB_NAME` | Database name | `task_management_db` |
| `DB_USER` | Postgres user | `postgres` |
| `DB_PASSWORD` | Postgres password | *(your password)* |
| `DB_HOST` | Postgres host | `localhost` |
| `DB_PORT` | Postgres port | `5432` |
| `JWT_SECRET` | Secret used to sign tokens | *(any long random string)* |
| `JWT_EXPIRES_IN` | Token lifetime | `1d` |
| `NODE_ENV` | Environment name | `development` |
| `CLIENT_URL` | *(optional)* Allowed frontend origin for CORS | `http://localhost:5173` |

Which file is loaded:
- `npm run dev` / `npm start` → `Environment/.env.demo`
- `npm run dev:local` / `npm run start:local` → `Environment/.env.local`


### 4. Start the server
```bash
npm run dev:local

```
On first start Sequelize creates the `users` and `tasks` tables automatically (`sequelize.sync()`). You should see:
```
PostgreSQL connected successfully ...
Server running on port 2002
```

### 5. Add seed data
Run this **after** step 4 (tables must exist). Paste it in pgAdmin's Query Tool or psql, connected to `task_management_db`:

```sql
-- Users (re-runnable: updates the password if the email already exists)

INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES
 ('Admin',    'admin@gmail.com', '$2b$10$UVoMdMXCfYnMNttzine15e2vQXXuZqNQVWqFtc3kfxFQBAcDaYBcq', 'admin', NOW(), NOW()),
 ('User One', 'user1@gmail.com', '$2b$10$9bgvLexbPtzIwdykvI7qFOn1i1nq5/fNKUlyhzIfcv3pgqepxioBq', 'user',  NOW(), NOW()),
 ('User Two', 'user2@gmail.com', '$2b$10$JQuiSUREW5j8lcdxfP51CuL2bGgo6J5aPeMkmjyCtDfw9e1J162CC', 'user',  NOW(), NOW())
ON CONFLICT (email) DO UPDATE SET password = EXCLUDED.password, role = EXCLUDED.role;

## Test Credentials

| Role | Email | Password |

| Admin | `admin@gmail.com` | `Admin@123` |
| User | `user1@gmail.com` | `user1@123` |
| User | `user2@gmail.com` | `user2@123` |

> Login is limited to 5 attempts per 15 minutes per IP. Restart the server to reset it during testing.

## NPM Scripts

| Command | What it does |

| `npm run dev` | Start with nodemon using `.env.demo` |
| `npm start` | Start with node using `.env.demo` |
| `npm run dev:local` | Start with nodemon using `.env.local` |
| `npm run start:local` | Start with node using `.env.local` |

## API Endpoints

Base URL: `http://localhost:2002/api`. Protected routes need `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Health check |
| POST | `/auth/login` | Public | Login, returns JWT + user |
| GET | `/auth/me` | Admin, User | Current user |
| GET | `/users` | Admin | List users |
| GET | `/users/:id` | Admin, or own profile | User details |
| POST | `/tasks` | Admin | Create task |
| GET | `/tasks` | Admin (all) / User (own) | List tasks – `search`, `status`, `priority`, `page`, `limit` |
| GET | `/tasks/:id` | Admin / assigned User | Task details |
| PUT | `/tasks/:id` | Admin | Update task |
| PATCH | `/tasks/:id/status` | Admin / assigned User | Update status |
| DELETE | `/tasks/:id` | Admin | Delete task |
| GET | `/dashboard/stats` | Admin (all) / User (own) | Task counts |

Full request/response examples (success and error) are in the Postman collection: https://documenter.getpostman.com/view/58756432/2sBYPy2BWF

**Allowed values:** priority `LOW | MEDIUM | HIGH` · status `PENDING | IN_PROGRESS | COMPLETED` · role `admin | user`

**Response format**
```json
{ "success": true,  "message": "...", "data": {} }
{ "success": false, "message": "..." }
```

## Project Structure
```
Backend/
├── Environment/        # .env.demo, .env.local, .env.example
└── Src/
    ├── server.js       # Entry point (DB connect + start)
    ├── app.js          # Express app, middleware, routes
    ├── Config/         # DB connection, env loader
    ├── Middleware/     # JWT auth, role check, rate limit
    └── Modules/
        ├── Auth/       # login, me
        ├── User/       # model + user APIs
        ├── Task/       # model + task APIs
        └── Dashboard/  # stats API
```

## Troubleshooting

| Error | Fix |

| `client password must be a string` | `DB_PASSWORD` is empty or the env file wasn't loaded – check the `Environment/` file name. |
| `password authentication failed for user "postgres"` | Wrong DB password in the env file. |
| `database "task_management_db" does not exist` | Do step 2. |
| `relation "users" does not exist` when seeding | Start the server once (step 4) before seeding. |
| `Too many login attempts` | Wait 15 minutes or restart the server. |
