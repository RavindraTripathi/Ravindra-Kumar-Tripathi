
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  icon: React.ReactNode;
  viewAllLink?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon, viewAllLink }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400">
          {icon}
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      </div>
      {viewAllLink && (
        <button className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 group">
          View All <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      )}
    </div>
  );
};

export default SectionHeader;
