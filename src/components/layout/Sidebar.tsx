import {
  AlignLeft,
  Layout,
  FileCode2,
  Settings,
  CalendarDays,
  Target
} from 'lucide-react';
import { clsx } from 'clsx';

export function Sidebar() {
  const menuItems = [
    { icon: Target, label: '要約', active: false },
    { icon: AlignLeft, label: 'バックログ', active: false },
    { icon: Layout, label: 'ボード', active: true }, // Board is currently active
    { icon: FileCode2, label: 'コード', active: false },
    { icon: Settings, label: '開発', active: false },
    { icon: CalendarDays, label: 'タイムライン', active: false },
  ];

  return (
    <aside className="w-64 bg-gray-50 border-r border-gray-200 h-full flex flex-col hidden md:flex shrink-0">
      <div className="p-4 border-b border-gray-200 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
          SP
        </div>
        <h1 className="font-semibold text-gray-800 text-sm">
          自分のスクラム プロジェクト
        </h1>
      </div>
      
      <nav className="p-4 flex-1">
        <ul className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={index}>
                <a
                  href="#"
                  className={clsx(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    item.active 
                      ? "bg-blue-50 text-blue-700" 
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <Icon size={18} className={item.active ? "text-blue-700" : "text-gray-500"} />
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  );
}
