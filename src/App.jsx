// src/App.jsx
import { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import ProgressBar from './components/ProgressBar';
import FilterButtons from './components/FilterButtons';

// Main app content component that uses theme
const AppContent = () => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [filter, setFilter] = useState('all');
  const { isDarkMode } = useTheme();

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, priority) => {
    if (text.trim()) {
      const newTask = {
        id: Date.now(),
        text,
        priority,
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTasks([...tasks, newTask]);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText, newPriority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText, priority: newPriority } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900' : 'bg-gray-100'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header with theme toggle */}
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-3xl font-bold ${
            isDarkMode ? 'text-white' : 'text-gray-900'
          }`}>
            FocusFlow
          </h1>
          <ThemeToggle />
        </div>

        {/* Main content with theme-aware styling */}
        <div className={`rounded-lg shadow-lg p-6 mb-6 transition-colors duration-300 ${
          isDarkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <TaskInput onAddTask={addTask} />
        </div>

        {tasks.length > 0 && (
          <>
            <div className={`rounded-lg shadow-lg p-6 mb-6 transition-colors duration-300 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <ProgressBar progress={progress} />
              
              <div className="mt-4">
                <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
              </div>
            </div>

            <div className={`rounded-lg shadow-lg p-6 transition-colors duration-300 ${
              isDarkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <TaskList 
                tasks={filteredTasks}
                onToggleTask={toggleTask}
                onDeleteTask={deleteTask}
                onEditTask={editTask}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Main App component with ThemeProvider wrapper
function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;