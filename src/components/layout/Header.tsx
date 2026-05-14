import { Search, Filter, Plus } from 'lucide-react';
import type { User } from '../../types';

interface HeaderProps {
  members: User[];
  onAddMemberClick: () => void;
}

export function Header({ members, onAddMemberClick }: HeaderProps) {
  return (
    <header className="px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-gray-200 bg-white">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="検索..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
          />
        </div>
        
        {/* Filter Button */}
        <button className="flex items-center gap-2 text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium transition-colors">
          <Filter size={18} />
          フィルター
        </button>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
        {/* Member Avatars */}
        <div className="flex -space-x-2">
          {members.map(member => (
            <div 
              key={member.id} 
              className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-medium border-2 border-white"
              title={member.name}
            >
              {member.initials}
            </div>
          ))}
        </div>
        
        {/* Add Member Button */}
        <button 
          onClick={onAddMemberClick}
          className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-gray-200 transition-colors"
          title="メンバー追加"
        >
          <Plus size={16} />
        </button>

        <div className="w-px h-6 bg-gray-300 mx-2"></div>

        {/* Complete Sprint Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          スプリントを完了
        </button>
      </div>
    </header>
  );
}
