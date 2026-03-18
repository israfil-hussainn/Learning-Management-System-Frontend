import { useTheme } from '../Context/ThemeContext';
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';
import { useState, useRef, useEffect } from 'react';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const themes = [
    { value: 'light', icon: FiSun, label: 'Light' },
    { value: 'dark', icon: FiMoon, label: 'Dark' },
    { value: 'system', icon: FiMonitor, label: 'System' }
  ];

  const CurrentIcon = themes.find(t => t.value === theme)?.icon;

  const handleThemeChange = (newTheme) => {
    toggleTheme(newTheme);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        className="p-2 rounded-lg bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 transition-all duration-200 shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        {CurrentIcon && <CurrentIcon size={20} />}
      </button>
      
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-200 z-50 min-w-[150px]">
          {themes.map((themeOption) => {
            const Icon = themeOption.icon;
            return (
              <button
                key={themeOption.value}
                onClick={() => handleThemeChange(themeOption.value)}
                className={`flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                  theme === themeOption.value 
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                    : 'text-slate-800 dark:text-slate-300'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{themeOption.label}</span>
                {theme === themeOption.value && (
                  <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full ml-auto"></div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
