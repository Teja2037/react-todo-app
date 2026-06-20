function TaskInput({ taskInput, setTaskInput, addTask }) {
  return (
    <div className="input-box">
      <input
        type="text"
        placeholder="Enter the task"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTask();
          }
        }}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}
export default TaskInput;
