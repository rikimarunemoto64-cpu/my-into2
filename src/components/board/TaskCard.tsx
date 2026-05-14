import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Task, User } from '../../types';
import {
  ChevronsUp,
  ChevronUp,
  Equal,
  ChevronDown,
  ChevronsDown
} from 'lucide-react';
import { clsx } from 'clsx';

interface TaskCardProps {
  task: Task;
  assignee?: User;
  onClick: (task: Task) => void;
}

const PriorityIcon = ({ priority }: { priority: Task['priority'] }) => {
  switch (priority) {
    case 'Highest': return <ChevronsUp size={16} className="text-red-500" />;
    case 'High': return <ChevronUp size={16} className="text-red-500" />;
    case 'Medium': return <Equal size={16} className="text-orange-500" />;
    case 'Low': return <ChevronDown size={16} className="text-blue-500" />;
    case 'Lowest': return <ChevronsDown size={16} className="text-blue-500" />;
    default: return <Equal size={16} className="text-gray-500" />;
  }
};

export function TaskCard({ task, assignee, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { type: 'Task', task } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onClick(task)}
      className={clsx(
        "bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow",
        isDragging && "opacity-50 border-blue-500 border-2"
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="text-xs text-gray-500 font-medium">
          {task.id}
        </div>
        
        <h3 className="text-sm font-medium text-gray-900 leading-tight">
          {task.title}
        </h3>
        
        <div className="flex items-center justify-between mt-2">
          <PriorityIcon priority={task.priority} />
          
          {assignee ? (
            <div 
              className="w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center text-[10px] font-medium border border-white"
              title={assignee.name}
            >
              {assignee.initials}
            </div>
          ) : (
            <div className="w-6 h-6 rounded-full bg-gray-200 border border-white"></div>
          )}
        </div>
      </div>
    </div>
  );
}
