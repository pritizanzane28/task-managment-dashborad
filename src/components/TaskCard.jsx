function TaskCard({ task, deleteTask, editTask }) {

  return (
    <div className="task-card">

      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Due: {task.dueDate}</p>

      <div className="task-buttons">
         <button className="edit-btn" onClick={() => editTask(task)}>Edit</button>
         <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
      </div>

    </div>
  );
}

export default TaskCard;