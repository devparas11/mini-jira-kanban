import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({ task, openEdit }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: task.id });

  return (
    <div
      ref={setNodeRef}
      className="task-card"
      style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined }}
    >
      {/* LEFT SIDE */}
      <div className="task-left">
        {/* DRAG HANDLE */}
        <div {...listeners} {...attributes} className="drag-handle">
          ⠿ {task.title}
          <span className={`priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>

        <p className="assignee">Assignee: {task.assignee || "-"}</p>
      </div>

      {/* EDIT BUTTON */}
      <button className="edit-btn" onClick={() => openEdit(task)}>
        Edit
      </button>
    </div>
  );
}
