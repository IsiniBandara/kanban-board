export default function TaskCard({ task, moveTaskLeft, moveTaskRight }) {
  return (
    <div className="bg-white p-3 rounded shadow mb-2 flex justify-between items-center">
      <span>{task.name}</span>
      <div className="flex gap-1">
        {task.status !== "To Do" && (
          <button
            onClick={() => moveTaskLeft(task.id)}
            className="bg-blue-500 text-white px-2 py-1 rounded"
          >
            ←
          </button>
        )}
        {task.status !== "Done" && (
          <button
            onClick={() => moveTaskRight(task.id)}
            className="bg-green-500 text-white px-2 py-1 rounded"
          >
            →
          </button>
        )}
      </div>
    </div>
  );
}
