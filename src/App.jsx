import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Medium");

  const addTask = () => {
    if (taskName.trim() === "") return;
    const newTask = {
      id: Date.now(),
      name: taskName,
      priority,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setPriority("Medium");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="app-container">
      <h1>📝 Task Manager App</h1>

      <div className="task-input">
        <input
          type="text"
          placeholder="Enter task name..."
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <p className="empty">No tasks yet</p>}
        {tasks.map((task) => (
          <li key={task.id} className={`task ${task.completed ? "completed" : ""}`}>
            <div className="task-details">
              <span className="task-name">{task.name}</span>
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
            </div>
            <div className="task-actions">
              <button onClick={() => toggleComplete(task.id)}>
                {task.completed ? "Undo" : "Done"}
              </button>
              <button className="delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
