// src/components/TaskList.jsx
import TaskItem from './TaskItem';
import { useTheme } from '../context/ThemeContext';

const TaskList = ({ tasks, onToggleTask, onDeleteTask, onEditTask }) => {
  const { isDarkMode } = useTheme();

  if (tasks.length === 0) {
    return (
      <p className={`text-center py-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        No tasks to display
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
          onEdit={onEditTask}
        />
      ))}
    </div>
  );
};

export default TaskList;