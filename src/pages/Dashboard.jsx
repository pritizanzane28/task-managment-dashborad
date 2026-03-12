import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {

  // Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 6;

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Reset page when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search]);

  // Add or Update Task
  const addTask = (task) => {

    if (editingTask) {
      const updatedTasks = tasks.map((t) =>
        t.id === editingTask.id ? { ...task, id: editingTask.id } : t
      );

      setTasks(updatedTasks);
      setEditingTask(null);
      return;
    }

    const newTask = {
      ...task,
      id: Date.now()
    };

    setTasks([...tasks, newTask]);
  };

  // Delete Task
  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (task) => {
    setEditingTask(task);
  };

  // Filter + Search
  const filteredTasks = tasks.filter((task) => {

    const matchStatus =
      filter === "All" || task.status === filter;

    const matchSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    return matchStatus && matchSearch;

  });

  // Pagination Logic
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;

  const currentTasks = filteredTasks.slice(
    indexOfFirstTask,
    indexOfLastTask
  );

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  return (
    <div className="dashboard">

      <h1>Task Management Dashboard</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Add Task */}
      <h3 className="add-task-title">Add New Task</h3>

      <TaskForm addTask={addTask} editingTask={editingTask} />

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
        <button onClick={() => setFilter("In Progress")}>In Progress</button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
      </div>

      <h2>Task List</h2>

      {currentTasks.length === 0 ? (
        <p className="empty">No tasks found</p>
      ) : (
        <div className="task-list">
          {currentTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 0 && (
        <div className="pagination">

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.max(prev - 1, 1))
            }
            disabled={currentPage === 1}
          >
            &lt;
          </button>

          <span className="page-number">
            {currentPage} / {totalPages}
          </span>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>

        </div>
      )}

    </div>
  );
}

export default Dashboard;