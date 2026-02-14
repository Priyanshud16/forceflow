// src/components/TaskItem.jsx
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);
  const { isDarkMode } = useTheme();

  const priorityColors = {
    low: isDarkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800',
    medium: isDarkMode ? 'bg-yellow-900 text-yellow-300' : 'bg-yellow-100 text-yellow-800',
    high: isDarkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-800'
  };

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(task.id, editText, editPriority);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className={`p-4 rounded-lg border transition-colors duration-200 ${
        isDarkMode ? 'border-gray-700 bg-gray-700' : 'border-gray-200 bg-gray-50'
      }`}>
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className={`w-full p-2 mb-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            isDarkMode 
              ? 'bg-gray-600 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        />
        <select
          value={editPriority}
          onChange={(e) => setEditPriority(e.target.value)}
          className={`w-full p-2 mb-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            isDarkMode 
              ? 'bg-gray-600 border-gray-600 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div className="flex space-x-2">
          <button
            onClick={handleEdit}
            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border transition-colors duration-200 ${
      isDarkMode 
        ? 'border-gray-700 hover:bg-gray-700' 
        : 'border-gray-200 hover:bg-gray-50'
    }`}>
      <div className="flex items-center space-x-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
        />
        <div className="flex-1">
          <span className={`${task.completed ? 'line-through' : ''} ${
            isDarkMode ? 'text-gray-200' : 'text-gray-900'
          }`}>
            {task.text}
          </span>
          <span className={`ml-2 text-xs px-2 py-1 rounded-full ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;