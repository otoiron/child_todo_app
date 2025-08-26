import { useEffect, useState } from "react";
import { Task } from "@/types/task";

const STORAGE_KEY = "child-tasks";

const initialTasks: Task[] = [
  {
    id: "1",
    title: "あさ起きたらやること",
    done: false,
    points: 10,
    children: [
      { id: "1-1", title: "顔を洗う", done: false, parentId: "1" },
      { id: "1-2", title: "着替える", done: false, parentId: "1" },
    ],
  },
  {
    id: "2",
    title: "よるねるまえにやること",
    done: false,
    points: 10,
    children: [
      { id: "2-1", title: "歯をみがく", done: false, parentId: "2" },
      { id: "2-2", title: "おふろに入る", done: false, parentId: "2" },
    ],
  },
];

export const useTaskState = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
          setInitialized(true);
          return;
        }
      } catch (e) {
        console.warn("Failed to parse stored tasks:", e);
      }
    }

    // Fallback to initialTasks if nothing valid in storage
    setTasks(initialTasks);
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (initialized) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [tasks, initialized]);

  const toggleTask = (id: string) => {
    console.log("Toggling task with ID:", id);
    setTasks((prev) => {
      console.log("Before update:", prev);

      const updated = prev.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : {
              ...task,
              children: task.children?.map((child) =>
                child.id === id ? { ...child, done: !child.done } : child
              ),
            }
      );

      console.log("After update:", updated);
      return updated;
    });
  };

  return { tasks, setTasks, toggleTask };
};
