import { useState } from 'react';
import type { Task, User, Priority, Status } from '../../types';
import { X, ChevronsUp, ChevronUp, Equal, ChevronDown, ChevronsDown } from 'lucide-react';

interface TaskModalProps {
  task?: Task; // If provided, we are editing. If not, creating new.
  defaultStatus?: Status;
  members: User[];
  onClose: () => void;
  onSave: (task: Task) => void;
}

const priorities: { value: Priority; label: string; icon: React.ReactNode }[] = [
  { value: 'Highest', label: 'Highest', icon: <ChevronsUp size={16} className="text-red-500" /> },
  { value: 'High', label: 'High', icon: <ChevronUp size={16} className="text-red-500" /> },
  { value: 'Medium', label: 'Medium', icon: <Equal size={16} className="text-orange-500" /> },
  { value: 'Low', label: 'Low', icon: <ChevronDown size={16} className="text-blue-500" /> },
  { value: 'Lowest', label: 'Lowest', icon: <ChevronsDown size={16} className="text-blue-500" /> },
];

const statuses: Status[] = ['TO DO', '進行中', 'レビュー中', '完了'];

export function TaskModal({ task, defaultStatus = 'TO DO', members, onClose, onSave }: TaskModalProps) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<Priority>(task?.priority || 'Medium');
  const [status, setStatus] = useState<Status>(task?.status || defaultStatus);
  const [assigneeId, setAssigneeId] = useState<string>(task?.assigneeId || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const savedTask: Task = {
      id: task?.id || `SCRUM-${Math.floor(Math.random() * 1000) + 10}`, // Mock ID generation
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      assigneeId: assigneeId || undefined,
    };

    onSave(savedTask);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            {task ? `${task.id} を編集` : 'タスクの作成'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Main Content (Title, Description) */}
            <div className="flex-1 flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  タイトル <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  説明
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            {/* Sidebar Content (Status, Assignee, Priority) */}
            <div className="w-full md:w-64 flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ステータス
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Status)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  {statuses.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  担当者
                </label>
                <select
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">未割り当て</option>
                  {members.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  優先度
                </label>
                <div className="relative">
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
                  >
                    {priorities.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                  <div className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none">
                    {priorities.find(p => p.value === priority)?.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 mt-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
