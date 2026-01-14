
import React from 'react';
import { Search, Menu, Bell, TrendingUp } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { Theme, SearchFilters, Category } from '../types';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  filters: SearchFilters;
  setFilters: (filters: SearchFilters) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, filters, setFilters }) => {
  const navItems: { label: string; category: Category | 'All' }[] = [
    { label: 'Home', category: 'All' },
    { label: 'Latest Jobs', category: 'Jobs' },
    { label: 'Admit Card', category: 'AdmitCards' },
    { label: 'Results', category: 'Results' },
    { label: 'Answer Key', category: 'AnswerKeys' },
    { label: 'Syllabus', category: 'Syllabus' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setFilters({ ...filters, category: 'All' })}>
            <div className="bg-blue-600 p-2 rounded-lg shadow-blue-500/20 shadow-lg">
              <TrendingUp className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              GovPath
            </h1>
          </div>

          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search jobs, exams, or departments..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-900 dark:text-slate-100"
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block relative p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button className="md:hidden p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar scroll-smooth">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setFilters({ ...filters, category: item.category })}
              className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                filters.category === item.category
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
