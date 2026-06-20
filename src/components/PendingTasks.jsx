function PendingTasks({ pendingTasks, completeTask, deletePendingTask }) {
  return (
    <>
      <h3>
        Task Pending
        <span className="count">({pendingTasks.length})</span>
      </h3>
      <div id="taskList">
        {pendingTasks.length === 0 ? (
          <p>No Pending Tasks</p>
        ) : (
          pendingTasks.map((task) => (
            <div className="task" key={task.id}>
              <input type="radio" onChange={() => completeTask(task.id)} />
              <span>{task.text}</span>
              <button
                className="delete-btn"
                onClick={() => deletePendingTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}
export default PendingTasks;
