import TaskCard from "./TaskCard";

export default function TaskColumn({
  title,
  tasks,
  moveTaskLeft,
  moveTaskRight,
}) {
  return (
    <div className="w-1/3 p-4">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="bg-gray-100 p-4 rounded min-h-[400px]"></div>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          moveTaskLeft={moveTaskLeft}
          moveTaskRight={moveTaskRight}
        />
      ))}
    </div>
  );
}
