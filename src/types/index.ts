export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  createdAt: string; // ISO 日期字符串
}

export type ColumnId = 'todo' | 'inProgress' | 'done';

export interface Column {
  id: ColumnId;
  title: string;
}

export type TaskState = {
  [K in ColumnId]: Task[];
};
