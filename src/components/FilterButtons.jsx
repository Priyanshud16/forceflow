// src/components/FilterButtons.jsx
import { useTheme } from '../context/ThemeContext';

const FilterButtons = ({ currentFilter, onFilterChange }) => {
  const { isDarkMode } = useTheme();

  const filters = ['all', 'active', 'completed'];

  const getButtonClasses = (filter) => {
    const baseClasses = "px-4 py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500";
    
    if (currentFilter === filter) {
      return `${baseClasses} bg-blue-600 text-white`;
    }
    
    return `${baseClasses} ${
      isDarkMode 
        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
    }`;
  };

  return (
    <div className="flex space-x-2">
      {filters.map(filter => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={getButtonClasses(filter)}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;