import { useState, useEffect } from "react";

function TaskForm({ addTask, editingTask }) {

  const [task, setTask] = useState({
    id: null,
    title: "",
    description: "",
    status: "Pending",
    dueDate: ""
  });

  // Fill form when editing
  useEffect(() => {
    if (editingTask) {
      setTask(editingTask);
    } else {
      setTask({
        id: null,
        title: "",
        description: "",
        status: "Pending",
        dueDate: ""
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTask((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.title.trim() === "") {
      alert("Task title is required");
      return;
    }

    addTask(task);

    // Reset form
    setTask({
      id: null,
      title: "",
      description: "",
      status: "Pending",
      dueDate: ""
    });
  };

  return (
    <div className="task-form-container">

      <form className="task-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={task.description}
          onChange={handleChange}
        />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
        />

        <button type="submit">
          {editingTask ? "Update Task" : "Add Task"}
        </button>

      </form>

    </div>
  );
}

export default TaskForm;