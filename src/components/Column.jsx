import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ id, title, tasks, openEdit }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="column">
      <h3 className="column-title">
        {title} ({tasks.length})
      </h3>

      {tasks.length === 0 && (
        <p className="empty-text" style={{padding:"0px 10px"}}>Drop tasks here</p>
      )}

      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} openEdit={openEdit} />
      ))}
    </div>
  );
}
