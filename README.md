# React Task Manager

A task management application built using React and Vite. The application allows users to add, view, complete, delete, and filter tasks through a simple and responsive interface.

## Features

- Add new tasks using an input form.
- Display tasks dynamically.
- Mark tasks as completed using checkboxes.
- Delete existing tasks.
- Filter tasks by All, Pending, and Completed.
- Display total, pending, and completed task statistics.
- Responsive layout for different screen sizes.
- Empty-state message when no tasks are available.

## Technologies Used

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- ESLint

## Project Structure

```text
react-task-manager/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   ├── FilterButtons.jsx
│   │   └── TaskStats.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## React Concepts Implemented

### 1. Components
The application is divided into reusable components such as Header, TaskForm, TaskList, TaskItem, FilterButtons, and TaskStats.

### 2. Props
Props are used to pass task information and event-handling functions from parent components to child components.

### 3. State Management
The `useState` hook manages the task list, individual task updates, and active filter.

### 4. Lists and Keys
The `map()` method dynamically renders tasks and filter buttons. Unique keys are assigned to list elements.

### 5. Forms and Event Handling
A controlled form handles user input and adds new tasks. Event handlers manage task completion and deletion.

### 6. Conditional Rendering
Conditional rendering displays an empty-state message when no tasks match the selected filter.

### 7. Immutable State Updates
The spread operator, `map()`, and `filter()` are used to update task data without directly modifying the existing state.

## Installation and Setup

### Prerequisites

- Node.js
- npm

### Steps

1. Clone the repository

2. Navigate to the project directory

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## Testing

The following functionalities can be tested:

- Adding new tasks.
- Preventing empty task submissions.
- Marking tasks as completed.
- Deleting tasks.
- Filtering tasks by status.
- Updating task statistics dynamically.
- Responsive layout at 360px, 768px, and 1280px screen widths.

## Linting

Run ESLint to check the code for potential errors and coding issues:

```bash
npm run lint
```

## Build

```bash
npm run build
```