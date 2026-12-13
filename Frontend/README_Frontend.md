# Task Management – Frontend
#
React web app for the Task Management system. Users must log in before they can open any page; the session stays active after a page refresh.

## Tech Stack

| Area | Technology |

| Runtime | Node.js |
| Framework | React 18 |
| Build tool | Vite 5 |
| Routing | React Router |
| API calls | Axios (separate `api/` folder) |
| Notifications | react-hot-toast |
| Styling | Plain CSS |

## Prerequisites

- Node.js 20+ (`node -v`)
- npm
- The **backend running** at `http://localhost:2002` (see the Backend README)

## Setup & Run

```
cd frontend
npm install
cp .env.demo .env      # Windows: copy .env.demo .env
npm run dev
```

Open **http://localhost:5173**

### Environment variable

| Variable | Description | Example |

| `VITE_API_URL` | Backend API base URL | `http://localhost:2002/api` |

> Restart `npm run dev` after changing `.env`. If the browser shows a CORS error, make sure the backend allows `http://localhost:5173` (its `CLIENT_URL`).

## Test Credentials

| Role | Email | Password |

| Admin | `admin@gmail.com` | `Admin@123` |
| User | `user1@gmail.com` | `user1@123` |
| User | `user2@gmail.com` | `user2@123` |

(Created by the seed SQL in the Backend README.)

## NPM Scripts

| Command | What it does |

| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |

## Features

**Everyone (after login)**
- Login with validation, persistent session (JWT in localStorage, checked with `/auth/me` on refresh)
- Dashboard with statistics from the backend and a Pending / In Progress / Completed board
- Search by title, filter by status and priority
- Task details and status change on assigned tasks
- Loading indicators, error messages, empty states, responsive layout

**Admin only**
- Create, edit and delete tasks (with delete confirmation)
- Assign tasks to team members
- All Tasks and Team Members pages

**User (team member)**
- Sees only tasks assigned to them – this is also enforced by the backend

## Pages

| Route | Page | Access |

| `/login` | Login | Public |
| `/` | Dashboard | Logged in |
| `/my-tasks` | My Tasks | Logged in |
| `/tasks` | All Tasks | Logged in |
| `/tasks/:id` | Task details | Logged in |
| `/tasks/new`, `/tasks/:id/edit` | Create / Edit task | Admin |
| `/team` | Team members | Admin |
| `/settings` | Profile | Logged in |

## Project Structure
```
src/
├── api/          # axiosInstance (base URL, token, 401 handling) + authApi, taskApi, userApi, dashboardApi
├── context/      # AuthContext (login, logout, persistence)
├── routes/       # ProtectedRoute (login + admin guards)
├── layouts/      # AppLayout (sidebar + top bar)
├── components/   # Sidebar, Topbar, TaskCard, TaskFilters, StatCard, Pagination, ConfirmModal, ...
├── pages/        # Login, Dashboard, TaskList, TaskDetail, TaskForm, TeamMembers, Settings
├── hooks/        # useDebounce
├── utils/        # constants, helpers
└── styles/       # index.css
```

## Troubleshooting

| Problem | Fix |

| Login fails / network error | Backend isn't running, or `VITE_API_URL` is wrong. |
| CORS error in console | Backend `CLIENT_URL` must be `http://localhost:5173`. |
| Redirected to login again and again | Token expired (default 1 day) – log in again. |
| `Too many login attempts` | Backend limits login to 5 tries per 15 minutes. |
