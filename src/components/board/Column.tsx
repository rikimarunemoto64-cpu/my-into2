import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { Task, ColumnData, User } from '../../types';
import { TaskCard } from './TaskCard';
import { Plus } from 'lucide-react';
import { clsx } from 'clsx';

interface ColumnProps {
  column: ColumnData;
  tasks: Task[];
  members: User[];
  onTaskClick: (task: Task) => void;
  onCreateTaskClick: (status: Task['status']) => void;
}

export function Column({ column, tasks, members, onTaskClick, onCreateTaskClick }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  return (
    <div className="flex flex-col flex-1 min-w-[280px] bg-gray-50/50 rounded-xl">
      <div className="p-3">
        <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wider">
          {column.title} <span className="text-gray-400 ml-1 font-normal">{tasks.length}</span>
        </h3>
      </div>
      
      <div 
        ref={setNodeRef}
        className={clsx(
          "flex-1 p-2 m-1 rounded-lg transition-colors flex flex-col gap-2 min-h-[150px]",
          isOver ? "bg-gray-200" : "bg-gray-100"
        )}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              assignee={members.find(m => m.id === task.assigneeId)}
              onClick={onTaskClick}
            />
          ))}
        </SortableContext>
        
        {column.id === 'TO DO' && (
          <button 
            onClick={() => onCreateTaskClick(column.id)}
            className="flex items-center justify-center gap-2 w-full p-2 mt-2 text-sm text-gray-600 hover:bg-gray-200 rounded-md transition-colors font-medium"
          >
            <Plus size={16} />
            作成
          </button>
        )}
      </div>
    </div>
  );
}
