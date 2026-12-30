function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;

  return (
    <div className="stats">
      <div>
        <h3>{total}</h3>
        <p>Total Tasks</p>
      </div>

      <div>
        <h3>{pending}</h3>
        <p>Pending</p>
      </div>

      <div>
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>
    </div>
  );
}

export default TaskStats;