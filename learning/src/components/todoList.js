import React, { useState } from "react";

function ToDoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add a new task
  const handleAddTask = () => {
    if (task.trim()) {
      setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
      setTask(""); // Clear the input field
    }
  };

  // Delete a task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Toggle completion status of a task
  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAddTask}>Add Task</button>

      <ul style={{ listStyleType: "none", padding: 0, marginTop: "20px" }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              textDecoration: t.completed ? "line-through" : "none",
              cursor: "pointer",
              marginBottom: "10px",
            }}
            onClick={() => toggleTaskCompletion(t.id)} // Mark task as complete/incomplete
          >
            {t.text}
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering toggleTaskCompletion
                handleDeleteTask(t.id);
              }}
              style={{
                cursor: "pointer",
                marginBottom: "10px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
