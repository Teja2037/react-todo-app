function CompletedTasks({ completedTasks, deleteCompletedTask }) {
  return (
    <div id="completedTask">
      <h3>
        Task Completed
        <span className="count">({completedTasks.length})</span>
      </h3>
      {completedTasks.length === 0 ? (
        <p>No Completed Tasks</p>
      ) : (
        completedTasks.map((task) => (
          <div className="completed-task" key={task.id}>
            <span>{task.text}</span>
            <button
              className="delete-btn"
              onClick={() => deleteCompletedTask(task.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}
export default CompletedTasks;
