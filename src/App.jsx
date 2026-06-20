import { useState, useEffect } from "react";
import "./App.css";
import TaskInput from "./components/TaskInput";
import PendingTasks from "./components/PendingTasks";
import CompletedTasks from "./components/CompletedTasks";
function App() {
  const [taskInput, setTaskInput] = useState("");
  const [pendingTasks, setPendingTasks] = useState(() => {
    const savedPending = localStorage.getItem("pendingTasks");
    return savedPending ? JSON.parse(savedPending) : [];
  });
  const [completedTasks, setCompletedTasks] = useState(() => {
    const savedCompleted = localStorage.getItem("completedTasks");
    return savedCompleted ? JSON.parse(savedCompleted) : [];
  });
  useEffect(() => {
    localStorage.setItem("pendingTasks", JSON.stringify(pendingTasks));
  }, [pendingTasks]);
  useEffect(() => {
    localStorage.setItem("completedTasks", JSON.stringify(completedTasks));
  }, [completedTasks]);
  const addTask = () => {
    if (taskInput.trim() === "") {
      alert("Please enter a task");
      return;
    }
    const newTask = {
      id: Date.now(),
      text: taskInput.trim(),
    };
    setPendingTasks((prev) => [...prev, newTask]);
    setTaskInput("");
  };
  const completeTask = (id) => {
    const task = pendingTasks.find((task) => task.id === id);
    if (!task) return;
    setCompletedTasks((prev) => [...prev, task]);
    setPendingTasks((prev) => prev.filter((task) => task.id !== id));
  };
  const deletePendingTask = (id) => {
    setPendingTasks((prev) => prev.filter((task) => task.id !== id));
  };
  const deleteCompletedTask = (id) => {
    setCompletedTasks((prev) => prev.filter((task) => task.id !== id));
  };
  return (
    <div className="container">
      <h2>ToDo Project</h2>
      <TaskInput
        taskInput={taskInput}
        setTaskInput={setTaskInput}
        addTask={addTask}
      />
      <PendingTasks
        pendingTasks={pendingTasks}
        completeTask={completeTask}
        deletePendingTask={deletePendingTask}
      />
      <CompletedTasks
        completedTasks={completedTasks}
        deleteCompletedTask={deleteCompletedTask}
      />
    </div>
  );
}
export default App;
