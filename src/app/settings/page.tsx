"use client";
import { useEffect, useState } from "react";
import { Task } from "@/types/task";
import styles from "./page.module.scss";
import { TaskEditButton } from "@/components/Atoms/TaskEditButton/TaskEditButton";
import { v4 as uuidv4 } from "uuid";

export default function Settings() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("child-tasks");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      } catch (e) {
        console.error("Failed to parse stored tasks:", e);
      }
    }
    setInitialized(true);
  }, []);

  const handleTaskTitleChange = (taskId: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, title: newTitle }
          : {
              ...task,
              children: task.children?.map((child) =>
                child.id === taskId ? { ...child, title: newTitle } : child
              ),
            }
      )
    );
  };

  const handleTaskPointsChange = (taskId: string, newPoints: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, points: newPoints } : task
      )
    );
  };

  const handleRemoveTask = (taskId: string) => {
    setTasks((prev) =>
      prev
        .filter((task) => task.id !== taskId)
        .map((task) => ({
          ...task,
          children: task.children?.filter((child) => child.id !== taskId),
        }))
    );
  };

  const handleInsertTaskAfter = (afterId: string, parentId?: string) => {
    console.log("afterId", afterId);
    if (!afterId) {
      const newParentId = uuidv4();
      const newTask: Task = {
        id: newParentId,
        title: "",
        done: false,
        points: 0,
        children: [
          {
            id: uuidv4(),
            title: "",
            done: false,
            parentId: newParentId,
          },
        ],
      };
      setTasks((prev) => [...prev, newTask]);
      return;
    }
    setTasks((prev) =>
      parentId
        ? prev.map((task) =>
            task.id === parentId
              ? {
                  ...task,
                  children: task.children?.flatMap((child) =>
                    child.id === afterId
                      ? [
                          child,
                          {
                            id: uuidv4(),
                            title: "",
                            done: false,
                            parentId,
                          },
                        ]
                      : [child]
                  ),
                }
              : task
          )
        : afterId
        ? [
            ...prev
              .flatMap((task) =>
                task.id === afterId
                  ? [
                      task,
                      {
                        id: uuidv4(),
                        title: "",
                        done: false,
                        points: 0,
                        children: [
                          {
                            id: uuidv4(),
                            title: "",
                            done: false,
                            parentId: "",
                          },
                        ],
                      },
                    ]
                  : [task]
              )
              .map((task) =>
                task.children?.some((child) => child.parentId === "")
                  ? {
                      ...task,
                      children: task.children.map((child) =>
                        child.parentId === ""
                          ? { ...child, parentId: task.id }
                          : child
                      ),
                    }
                  : task
              ),
          ]
        : prev
    );
  };

  useEffect(() => {
    if (initialized) {
      localStorage.setItem("child-tasks", JSON.stringify(tasks));
      console.log(tasks);
    }
  }, [tasks, initialized]);

  return (
    <main className={styles.wrapper}>
      <h2 className={styles.heading}>設定</h2>
      <div className={styles.container}>
        {tasks.map((task) => (
          <div key={task.id}>
            <div className={styles.parentHeader}>
              <input
                type="text"
                className={styles.parentTitle}
                value={task.title}
                onChange={(e) => handleTaskTitleChange(task.id, e.target.value)}
              />
              <div className={styles.points}>
                <input
                  type="number"
                  value={task.points ?? 0}
                  onChange={(e) =>
                    handleTaskPointsChange(
                      task.id,
                      parseInt(e.target.value, 10) || 0
                    )
                  }
                  className={styles.pointsInput}
                />
              </div>
              <TaskEditButton
                type="add"
                onClick={() => handleInsertTaskAfter(task.id)}
              />
              <TaskEditButton
                type="remove"
                onClick={() => handleRemoveTask(task.id)}
              />
            </div>
            <ul className={styles.list}>
              {task.children?.map((child) => (
                <li key={child.id} className={styles.item}>
                  <input
                    type="text"
                    value={child.title}
                    onChange={(e) =>
                      handleTaskTitleChange(child.id, e.target.value)
                    }
                    className={styles.input}
                  />
                  <TaskEditButton
                    type="add"
                    onClick={() => handleInsertTaskAfter(child.id, task.id)}
                  />
                  <TaskEditButton
                    type="remove"
                    onClick={() => handleRemoveTask(child.id)}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <TaskEditButton
          type="add"
          onClick={() =>
            handleInsertTaskAfter(tasks[tasks.length - 1]?.id ?? "")
          }
        />
      </div>
    </main>
  );
}
