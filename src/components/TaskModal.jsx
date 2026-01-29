import { useEffect, useState } from "react";

export default function TaskModal({ setTasks, closeModal, editingTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [assignee, setAssignee] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setPriority(editingTask.priority || "Low");
      setAssignee(editingTask.assignee || "");
    } else {
      setTitle("");
      setDescription("");
      setPriority("Low");
      setAssignee("");
    }
    setError("");
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? { ...t, title, description, priority, assignee }
            : t
        )
      );
    } else {
      setTasks((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          title,
          description,
          priority,
          assignee,
          status: "todo",
        },
      ]);
    }

    closeModal();
  };

  const handleDelete = () => {
    if (window.confirm("Delete this task?")) {
      setTasks((prev) => prev.filter((t) => t.id !== editingTask.id));
      closeModal();
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 className="modal-title">{editingTask ? "Edit Task" : "Add Task"}</h2>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            className="modal-input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />

          <textarea
            className="modal-textarea"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="modal-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            className="modal-input"
            placeholder="Assignee"
            value={assignee}
            onChange={(e) => setAssignee(e.target.value)}
          />

          {error && <p className="modal-error">{error}</p>}

          <div className="modal-buttons">
            <button type="submit" className="btn btn-primary">
              {editingTask ? "Update" : "Create"}
            </button>

            {editingTask && (
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Delete
              </button>
            )}

            <button
              type="button"
              className="btn btn-secondary"
              onClick={closeModal}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
