const TaskCard = ({ task, onDelete, onToggle }) => {
  return (
    <div className="task-card">
      <span className={task.completed ? "title completed" : "title"}>
        {task.title}
      </span>
      <div className="actions">
        <button onClick={() => onToggle(task.id)} className="btn btn-success">
          {task.completed ? "Undo" : "Done"}
        </button>
        <button onClick={() => onDelete(task.id)} className="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;

    