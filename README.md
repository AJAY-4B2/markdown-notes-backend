# 📝 MarkNotes — Markdown Notes Application

A full-stack Markdown notes app with live split-screen preview, JWT authentication, tags, version history, and debounced auto-save.

> ✅ **Windows compatible** — uses `sqlite3` (no Visual Studio / C++ build tools required)

---

## 🚀 Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React.js, React Router, Axios  |
| Backend   | Node.js + Express              |
| Database  | SQLite (via `sqlite3`)         |
| Auth      | JWT + bcryptjs                 |

---

## ✅ Features

- **CRUD** — Create, edit, delete, list notes
- **Live Split-Screen Preview** — Editor + rendered Markdown side by side
- **Debounced Auto-Save** — 800ms after you stop typing
- **JWT Authentication** — Register/login with hashed passwords
- **Tags & Category Filter** — Create and assign tags, filter by tag
- **Full-Text Search** — Search note titles and content
- **Version History** — Every save creates a snapshot; restore any version
- **Dark / Light Mode** — Persisted in localStorage
- **Pagination** — Backend supports `page` + `limit`

---

## 📁 Project Structure

```
markdown-notes-app/
├── backend/
│   ├── src/
│   │   ├── controllers/        authController.js  notesController.js  tagsController.js
│   │   ├── routes/             auth.js  notes.js  tags.js
│   │   ├── middleware/         auth.js  (JWT verification)
│   │   ├── db/                 index.js  (sqlite3 helpers)  migrate.js
│   │   └── index.js            Express entry point
│   ├── data/                   SQLite DB file (auto-created on migrate)
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/                Axios client
    │   ├── components/         Sidebar  TagManager  VersionHistory
    │   ├── hooks/              useAuth  useDebounce
    │   ├── pages/              Home  Login  Register
    │   ├── styles/             global.css
    │   └── utils/              markdown.js (custom renderer)
    ├── public/index.html
    ├── .env.example
    └── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites

- **Node.js v18+** (v24 works fine)
- **npm v9+**

---

### Step 1 — Extract the zip

Unzip `markdown-notes-app.zip` and open a terminal inside the `markdown-notes-app/` folder.

---

### Step 2 — Backend

```bash
cd backend
npm install
```

Copy and configure the environment file:

```bash
# Windows (PowerShell)
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

Open `.env` and set a secret key:

```
PORT=5000
JWT_SECRET=paste_any_long_random_string_here
JWT_EXPIRES_IN=7d
DB_PATH=./data/notes.db
NODE_ENV=development
```

Run the database migration (creates the SQLite file + all tables):

```bash
npm run migrate
```

Start the backend:

```bash
npm run dev       # development — auto-restarts on file changes
# or
npm start         # production
```

✅ Backend runs at **http://localhost:5000**

---

### Step 3 — Frontend (new terminal)

```bash
cd frontend
npm install
```

```bash
# Windows (PowerShell)
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

`.env` already contains the correct value:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

✅ Frontend runs at **http://localhost:3000**

---

## 🗄️ Database Schema

```sql
users         — id, username, email, password_hash, timestamps
notes         — id, user_id, title, content, is_deleted, timestamps
tags          — id, user_id, name, color
note_tags     — note_id ⟷ tag_id  (join table)
note_versions — id, note_id, title, content, created_at
```

---

## 📡 API Reference

### Auth
| Method | Path                | Description   |
|--------|---------------------|---------------|
| POST   | /api/auth/register  | Register      |
| POST   | /api/auth/login     | Login         |
| GET    | /api/auth/me        | Current user  |

### Notes  *(all require `Authorization: Bearer <token>`)*
| Method | Path                                   | Description            |
|--------|----------------------------------------|------------------------|
| GET    | /api/notes?search=&tag=&page=&limit=   | List notes             |
| POST   | /api/notes                             | Create note            |
| GET    | /api/notes/:id                         | Get note               |
| PUT    | /api/notes/:id                         | Update note            |
| DELETE | /api/notes/:id                         | Soft-delete note       |
| GET    | /api/notes/:id/versions                | Version history        |
| POST   | /api/notes/:id/restore/:versionId      | Restore version        |

### Tags
| Method | Path          | Description |
|--------|---------------|-------------|
| GET    | /api/tags     | List tags   |
| POST   | /api/tags     | Create tag  |
| DELETE | /api/tags/:id | Delete tag  |

---

## 🔧 All npm Scripts

```bash
# Backend
npm run migrate    # Create DB and tables
npm run dev        # Dev server (nodemon)
npm start          # Production server

# Frontend
npm start          # Dev server
npm run build      # Production build
```

---

## 🎬 Demo Video Checklist

- Register / login flow
- Create a new note
- Write Markdown, watch live split-screen preview
- Switch Editor / Split / Preview modes
- Add and filter by tags
- Search notes
- Version history and restore
- Dark / Light mode toggle
- Delete a note
