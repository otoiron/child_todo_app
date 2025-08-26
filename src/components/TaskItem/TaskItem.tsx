import { FC } from "react";
import { Task } from "@/types/task";
import styles from "./TaskItem.module.scss";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
};

export const TaskItem: FC<Props> = ({ task, onToggle }) => {
  return (
    <div className={styles.taskItem}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <span className={task.done ? styles.done : ""}>{task.title}</span>
    </div>
  );
};
