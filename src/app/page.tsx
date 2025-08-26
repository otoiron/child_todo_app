"use client";

import { useTaskState } from "@/hooks/useTaskState";
import { TaskItem } from "@/components/TaskItem/TaskItem";

export default function Home() {
  const { tasks, toggleTask } = useTaskState();

  return (
    <main style={{ padding: 24 }}>
      <h1>今日のタスク</h1>
      {tasks.length === 0 && <p>タスクがありません</p>}
      {tasks.map((task) => (
        <div key={task.id}>
          <p style={{ fontWeight: "bold" }}>{task.title}</p>
          {task.children?.map((child) => (
            <TaskItem key={child.id} task={child} onToggle={toggleTask} />
          ))}
        </div>
      ))}
    </main>
  );
}
