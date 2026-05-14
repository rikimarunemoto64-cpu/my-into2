import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { User } from '../../types';

interface LayoutProps {
  children: ReactNode;
  members: User[];
  onAddMemberClick: () => void;
}

export function Layout({ children, members, onAddMemberClick }: LayoutProps) {
  return (
    <div className="flex h-screen w-full bg-white overflow-hidden text-gray-900 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header members={members} onAddMemberClick={onAddMemberClick} />
        <main className="flex-1 overflow-auto p-6 bg-white">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">ボード</h2>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
