// src/components/TaskInput.jsx
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const TaskInput = ({ onAddTask }) => {
  const [taskText, setTaskText] = useState('');
  const [priority, setPriority] = useState('medium');
  const { isDarkMode } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText, priority);
      setTaskText('');
    }
  };

  const priorityColors = {
    low: isDarkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800',
    medium: isDarkMode ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800',
    high: isDarkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col space-y-2">
        <label htmlFor="task" className={`text-sm font-medium ${
          isDarkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          New Task
        </label>
        <input
          type="text"
          id="task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter your task..."
          className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${
            isDarkMode 
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
        />
      </div>

      <div className="flex flex-col space-y-2">
        <label htmlFor="priority" className={`text-sm font-medium ${
          isDarkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Priority
        </label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className={`p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200 ${
            isDarkMode 
              ? 'bg-gray-700 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <span className={`text-xs px-2 py-1 rounded-full ${priorityColors[priority]}`}>
          Preview: {priority} priority
        </span>
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskInput;