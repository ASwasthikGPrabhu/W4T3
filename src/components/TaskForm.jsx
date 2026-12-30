import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [taskTitle, setTaskTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (taskTitle.trim() === "") return;

    onAddTask(taskTitle);
    setTaskTitle("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a new task..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;