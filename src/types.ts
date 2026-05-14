export type Priority = 'Highest' | 'High' | 'Medium' | 'Low' | 'Lowest';

export type Status = 'TO DO' | '進行中' | 'レビュー中' | '完了';

export interface User {
  id: string;
  name: string;
  initials: string;
}

export interface Task {
  id: string; // e.g. SCRUM-1
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  assigneeId?: string;
}

export interface ColumnData {
  id: Status;
  title: string;
}
