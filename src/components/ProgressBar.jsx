// src/components/ProgressBar.jsx
import { useTheme } from '../context/ThemeContext';

const ProgressBar = ({ progress }) => {
  const { isDarkMode } = useTheme();

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
          Progress
        </span>
        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
          {Math.round(progress)}%
        </span>
      </div>
      <div className={`w-full h-4 rounded-full overflow-hidden ${
        isDarkMode ? 'bg-gray-700' : 'bg-gray-200'
      }`}>
        <div 
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;