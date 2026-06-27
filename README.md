# Taskify - Modern Full-Stack Todo Application

A beautiful, high-fidelity full-stack Todo application built with a **React** frontend, a **Node.js/Express** backend, and a custom **Glassmorphic Space-Dark** design system.

---

## 🚀 Features

### Frontend (React + Vite)
- **Glassmorphic UI**: Backdrop filters, smooth micro-animations, neon glow hover effects, custom scrollbars, and customized checkboxes.
- **Multi-Page Routing**: Powered by `react-router-dom` to support independent pages (Task List and Task Details) via URL routing.
- **Stats Dashboard**: Dynamic counters tracking total, pending, and completed tasks.
- **Inline Editing**: Double-click titles or click edit icons to update tasks directly inside the list card.
- **Quick Filters**: Instantly filter tasks by *All*, *Pending*, and *Completed*.
- **Detailed Inspector**: Navigate to `/todo?id=<task_id>` to view full descriptions, creation timestamps, and perform status updates, edits, or deletions directly from the inspector.
- **Axios Integration**: Smooth REST API integration with loading and error boundaries.

### Backend (Node.js + Express)
- **RESTful API**: Standardized JSON endpoints (`GET /todos`, `GET /todos/:id`, `POST /todos`, `PUT /todos/:id`, `DELETE /todos/:id`).
- **File Database**: Data is persisted in `todos.json` locally on the server.
- **UUID Identifiers**: Fully unique task IDs using the standard `uuid` package.
- **CORS Configured**: Seamless communication across localhost ports.

---

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── package.json
│   ├── server.js          # Express API server
│   └── todos.json         # Database file (seeded)
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx        # Routing configuration
│       ├── index.css      # Custom Glassmorphic design system
│       └── pages/
│           ├── TodoList.jsx     # Main list dashboard
│           └── TodoDetails.jsx  # Task inspector view
└── README.md
```

---

## 🛠️ How to Run the Application

This project has been set up with a self-contained portable Node.js environment under `todo-app/../node` for absolute convenience, but you can also use your global Node.js installation if available.

### Option A: Using Global Node.js

#### 1. Start the Backend Server
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on `http://localhost:5000`):
   ```bash
   npm run dev
   ```

#### 2. Start the Frontend Client
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (runs on `http://localhost:5173`):
   ```bash
   npm run dev
   ```

---

### Option B: Using the Self-Contained Local Node.js

If you do not have Node.js/npm installed globally or on your PATH, use these commands from the **project root folder** in PowerShell:

#### 1. Start the Backend Server
```powershell
$env:PATH = "$(pwd)\..\node;" + $env:PATH
Start-Process -FilePath "$(pwd)\..\node\npm.cmd" -ArgumentList "run dev" -WorkingDirectory "$(pwd)\backend" -NoNewWindow
```

#### 2. Start the Frontend Client
```powershell
$env:PATH = "$(pwd)\..\node;" + $env:PATH
Start-Process -FilePath "$(pwd)\..\node\npm.cmd" -ArgumentList "run dev" -WorkingDirectory "$(pwd)\frontend" -NoNewWindow
```

---

## 📡 API Reference

| Endpoint | Method | Description | Body Params |
| :--- | :--- | :--- | :--- |
| `/todos` | `GET` | Retrieve all tasks | *None* |
| `/todos/:id` | `GET` | Retrieve details of a specific task | *None* |
| `/todos` | `POST` | Create a new task | `{ title: string, description?: string }` |
| `/todos/:id` | `PUT` | Update details or completed status | `{ title?: string, description?: string, completed?: boolean }` |
| `/todos/:id` | `DELETE` | Delete a specific task | *None* |
