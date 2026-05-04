export interface Task {
  id: string;
  title: string;
  createdAt: number;
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export interface Board {
  [key: string]: Column;
}

export type ColumnId = 'todo' | 'inProgress' | 'done';
