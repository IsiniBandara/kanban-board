import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
// import TaskColumn from "./components/TaskColumn";
import { useLocalStorage } from "./hooks/UseLocalStorage.jsx";
import Column from "./components/TaskColumn.jsx";

function App() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [newTaskName, setNewTaskName] = useState("");
  const [error, setError] = useState("");

  const addTask = () => {
    // Trim whitespace
    const trimmedName = newTaskName.trim();

    // Validation: check if empty
    if (!trimmedName) {
      setError("Task name cannot be empty.");
      return;
    }

    // Validation: check for duplicates (case insensitive)
    const exists = tasks.some(
      (task) => task.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (exists) {
      setError("Task with this name already exists.");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: trimmedName,
      status: "To Do",
    };
    setTasks([...tasks, newTask]);
    setNewTaskName("");
    setError("");
  };

  const moveTaskLeft = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status:
                task.status === "In Progress"
                  ? "To Do"
                  : task.status === "Done"
                  ? "In Progress"
                  : task.status,
            }
          : task
      )
    );
  };

  const moveTaskRight = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status:
                task.status === "To Do"
                  ? "In Progress"
                  : task.status === "In Progress"
                  ? "Done"
                  : task.status,
            }
          : task
      )
    );
  };
  const statuses = ["To Do", "In Progress", "Done"];

  return (
    <div className="p-5 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Kanban Board</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="flex-1 p-2 rounded border"
          placeholder="New Task"
          value={newTaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Task
        </button>
      </div>
      {/* Error Message */}
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="flex gap-2">
        {statuses.map((status) => (
          <Column
            key={status}
            title={status}
            tasks={tasks.filter((task) => task.status === status)}
            moveTaskLeft={(id) => moveTaskLeft(id, "left")}
            moveTaskRight={(id) => moveTaskRight(id, "right")}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
