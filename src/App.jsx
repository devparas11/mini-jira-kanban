import { useEffect, useState, useCallback } from "react";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddClick = useCallback(() => {
    setEditingTask(null);
    setIsModalOpen(true);
  }, []);

  const handleEditClick = useCallback((task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingTask(null);
    setIsModalOpen(false);
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  return (
    <div className="MainBox">
      <h1 className="dbTitle">Kanban Task Board</h1>

      <div className="Filterbox"
      >
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button onClick={handleAddClick}>Add Task</button>
      </div>

      <Board
        tasks={filteredTasks}
        setTasks={setTasks}
        openEdit={handleEditClick}
        isModalOpen={isModalOpen}
      />

      {isModalOpen && (
        <TaskModal
          setTasks={setTasks}
          closeModal={closeModal}
          editingTask={editingTask}
        />
      )}
    </div>
  );
}
