import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Board } from './components/board/Board';
import { MemberModal } from './components/modals/MemberModal';
import { TaskModal } from './components/modals/TaskModal';
import { initialMembers, initialColumns, initialTasks } from './data/initialData';
import type { Task, User, Status } from './types';

function App() {
  const [members, setMembers] = useState<User[]>(initialMembers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Modals state
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [taskModalConfig, setTaskModalConfig] = useState<{
    isOpen: boolean;
    task?: Task;
    defaultStatus?: Status;
  }>({ isOpen: false });

  const handleAddMember = (newUser: User) => {
    setMembers([...members, newUser]);
    setIsMemberModalOpen(false);
  };

  const handleSaveTask = (savedTask: Task) => {
    if (tasks.some(t => t.id === savedTask.id)) {
      setTasks(tasks.map(t => t.id === savedTask.id ? savedTask : t));
    } else {
      setTasks([...tasks, savedTask]);
    }
    setTaskModalConfig({ isOpen: false });
  };

  return (
    <>
      <Layout 
        members={members} 
        onAddMemberClick={() => setIsMemberModalOpen(true)}
      >
        <Board 
          columns={initialColumns} 
          tasks={tasks} 
          members={members}
          activeTask={activeTask}
          setActiveTask={setActiveTask}
          setTasks={setTasks}
          onTaskClick={(task) => setTaskModalConfig({ isOpen: true, task })}
          onCreateTaskClick={(status) => setTaskModalConfig({ isOpen: true, defaultStatus: status })}
        />
      </Layout>

      {isMemberModalOpen && (
        <MemberModal 
          onClose={() => setIsMemberModalOpen(false)} 
          onSave={handleAddMember} 
        />
      )}

      {taskModalConfig.isOpen && (
        <TaskModal
          task={taskModalConfig.task}
          defaultStatus={taskModalConfig.defaultStatus}
          members={members}
          onClose={() => setTaskModalConfig({ isOpen: false })}
          onSave={handleSaveTask}
        />
      )}
    </>
  );
}

export default App;
