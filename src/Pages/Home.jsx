import { useState } from "react";
import TaskForm from "../Components/TaskForm";
import TaskCard from "../Components/TaskCard";

const Home = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (title) => {
    const newTask = { id: Date.now(), title, completed: false };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => setTasks(tasks.filter(task => task.id !== id));
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="container">
      <h1>My Tasks</h1>
      <TaskForm addTask={addTask} />
      <div className="task-list">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onToggle={toggleTask}
            />
          ))
        ) : (
          <p className="empty">No tasks yet. Add one!</p>
        )}
      </div>
    </div>
  );
};

export default Home;
