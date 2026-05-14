import type { Task, User, ColumnData } from '../types';

export const initialMembers: User[] = [
  { id: 'u1', name: 'User A', initials: 'UA' },
  { id: 'u2', name: 'User B', initials: 'UB' },
];

export const initialColumns: ColumnData[] = [
  { id: 'TO DO', title: 'TO DO' },
  { id: '進行中', title: '進行中' },
  { id: 'レビュー中', title: 'レビュー中' },
  { id: '完了', title: '完了' },
];

export const initialTasks: Task[] = [
  {
    id: 'SCRUM-1',
    title: 'エビデンス集め',
    priority: 'Highest',
    status: '進行中',
    assigneeId: 'u1',
  },
  {
    id: 'SCRUM-2',
    title: 'システム内容英語',
    priority: 'High',
    status: '進行中',
    assigneeId: 'u2',
  },
  {
    id: 'SCRUM-3',
    title: 'プロジェクト管理基盤作り',
    priority: 'Medium',
    status: '進行中',
    assigneeId: 'u1',
  },
  {
    id: 'SCRUM-4',
    title: 'エビデンス英語資料作成',
    priority: 'Low',
    status: '進行中',
    assigneeId: 'u2',
  },
  {
    id: 'SCRUM-5',
    title: 'VRとAI活用法',
    priority: 'Lowest',
    status: '進行中',
    assigneeId: 'u1',
  },
];
