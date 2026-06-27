# Taskify - Features & Functionality Documentation

This document provides a detailed breakdown of all the features and technical implementations of the Taskify Todo application.

---

## 🗺️ Routing & Navigation Architecture

The application uses **React Router (v6)** to implement a multi-page experience with client-side routing instead of a single page container layout.

- **Main Dashboard (`/`)**: Renders the task dashboard (`TodoList` component).
- **Task Inspector (`/todo`)**: Renders the task details view (`TodoDetails` component).
- **Query String Parameter Binding**: 
  - The inspector page reads the task ID directly from the URL query parameters (e.g., `/todo?id=1`).
  - Implemented using the `useSearchParams` hook from `react-router-dom`:
    ```javascript
    const [searchParams] = useSearchParams();
    const todoId = searchParams.get('id');
    ```

---

## 📋 Page 1: Todo List Dashboard (`/`)

The primary page serves as a control hub for all task activities.

### 📊 1. Performance & Status Dashboard
At the top of the dashboard, a stats counter panel dynamically calculates and aggregates current task statistics from the state:
- **Total Tasks**: The total count of all tasks.
- **Pending**: The count of uncompleted tasks (highlighted in Purple).
- **Completed**: The count of checked tasks (highlighted in Cyan).

### ➕ 2. Create Task Functionality
- **Form Controls**: Features input fields for **Title** (required) and **Description** (optional).
- **Behavior**: Submitting the form triggers a `POST` request to the backend. On success, the task is appended to the local state, automatically updating the list and the stats counter.

### 🔍 3. Quick Filtering
A toggle filter bar allows users to filter the list view dynamically:
- **All**: Displays every task in the database.
- **Pending**: Filters to show only uncompleted tasks.
- **Completed**: Filters to show only checked tasks.

### ✏️ 4. Inline Editing
- **Interactive Trigger**: Users can click the edit icon on any task card.
- **Inline Controls**: Replaces the static todo card layout with an inline form showing a text input for the Title and a textarea for the Description.
- **Actions**: Shows **Save** and **Cancel** buttons. Saving updates the database using a `PUT` request and updates the state.

### ❌ 5. Delete Task
- **Confirmation Boundary**: Clicking the trash icon prompts the user with a confirmation window (`window.confirm`) to prevent accidental deletion.
- **Behavior**: Deletes the task from the database via a `DELETE` request and filters it out of the local state.

### 🔗 6. Deep Linking to Details
- Clicking on the title of a task card routes the application to `/todo?id=<task_id>`, loading the inspector page.

---

## 🔍 Page 2: Todo Details Inspector (`/todo`)

The inspector page provides focused space to view, examine, and modify a specific task.

### 📥 1. Dynamic API Loading
- Reads the `id` query parameter from the URL, and executes a `GET /todos/:id` request using Axios.
- **Error Handling**: Displays custom styled error states (with a "Back to List" link) if the ID is invalid, missing, or does not exist in the database.
- **Loading State**: Displays a premium spinning loader while fetching data from the backend.

### 📝 2. Metadata & Description Inspector
- **Title Display**: Renders the task title in extra-bold Outfit typography.
- **Description Viewer**: Renders the detailed multiline description (supports line breaks with `white-space: pre-wrap`). Shows a placeholder if no description is present.
- **Status Badge**: Renders a glowing pill badge matching the task state (**Completed** in green-cyan or **Pending** in purple).
- **Timestamp Tracker**: Shows the exact date and time the task was created, formatted to the user's local standard.

### ⚡ 3. Direct Quick Actions
To avoid navigating back for minor updates, the details page exposes action shortcuts at the footer:
- **Status Toggle**: A primary button that changes label and behavior based on the current state ("Mark as Completed" or "Mark as Pending").
- **Edit Details**: Toggles an edit overlay form to modify Title and Description.
- **Delete Task**: Confirms and deletes the task, then automatically navigates the user back to the list dashboard (`/`).

---

## 📡 Backend API specifications

The backend is built using Node.js and Express, storing data in a local JSON file (`todos.json`).

### 1. `GET /todos`
- **Description**: Reads the contents of `todos.json` and returns the array of all todos.
- **Response**: `200 OK` with JSON array.

### 2. `GET /todos/:id`
- **Description**: Finds a specific todo by its UUID.
- **Response**: `200 OK` with JSON object, or `404 Not Found` if the ID is missing.

### 3. `POST /todos`
- **Description**: Creates a new task.
- **Request Body**: `{ title: string, description: string }`
- **Generates**: Unique `id` (v4 UUID) and `createdAt` (ISO string timestamp).
- **Response**: `201 Created` with the new task object.

### 4. `PUT /todos/:id`
- **Description**: Updates fields on a task.
- **Request Body**: `{ title?: string, description?: string, completed?: boolean }`
- **Response**: `200 OK` with the updated task object.

### 5. `DELETE /todos/:id`
- **Description**: Deletes a specific task.
- **Response**: `200 OK` with success message.

---

## 💾 JSON Database Schema

The todos are persisted in `backend/todos.json`. Each entry matches the following structure:

```json
{
  "id": "e6b72a6b-c74b-4b21-8255-73ad8278ea43",
  "title": "Build premium UI designs",
  "description": "Create high-fidelity glassmorphic dashboard views for the task list and detailed todo inspector.",
  "completed": false,
  "createdAt": "2026-06-27T11:30:00.000Z"
}
```

---

## 🎨 Design System & CSS Aesthetics

The entire application styling is written in pure vanilla CSS (`src/index.css`) to enforce a custom look without third-party design frameworks:
- **Color Gradients**: Uses `#6366f1` (Indigo), `#a855f7` (Purple), and `#06b6d4` (Cyan).
- **Glassmorphism**: Cards and panels have `backdrop-filter: blur(12px)` and semi-transparent backgrounds (`rgba(18, 19, 28, 0.7)`).
- **Micro-Animations**:
  - Task cards slide in on mount and translate `4px` to the right on hover.
  - Buttons float and scale on click.
  - Spinner loader rotates on loading actions.
- **Custom Scrollbar**: Dark scrollbar track with a glow-accented scroll thumb.
- **Custom Checkboxes**: Custom HTML/CSS styled checkbox replaces the default browser box.
