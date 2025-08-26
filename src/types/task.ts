export type Task = {
  id: string;
  title: string;
  done: boolean;
  parentId?: string;
  children?: Task[];
  points?: number;
};

export type TaskLog = {
  date: string;
  taskId: string;
  parentId?: string;
  points: number;
  completed: boolean;
};
