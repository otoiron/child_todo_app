import React from "react";
import styles from "./TaskEditButton.module.scss";

type Props = {
  type: "add" | "remove";
  onClick: () => void;
  className?: string;
};

export const TaskEditButton: React.FC<Props> = ({ type, onClick, className }) => {
  const label = type === "add" ? "＋" : "−";
  const typeClass = type === "add" ? styles.add : styles.remove;

  return (
    <button onClick={onClick} className={`${styles.button} ${typeClass} ${className ?? ""}`}>
      {label}
    </button>
  );
};
