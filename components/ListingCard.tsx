
import React from 'react';
import { Calendar, ChevronRight, Zap, CheckCircle2, FileText, Landmark } from 'lucide-react';
import { Listing } from '../types';

interface ListingCardProps {
  listing: Listing;
  onClick: (listing: Listing) => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onClick }) => {
  const dateObj = new Date(listing.releaseDate);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString('en-IN', { month: 'short' });
  const year = dateObj.getFullYear();

  return (
    <div 
      onClick={() => onClick(listing)}
      className="group flex items-start gap-3 p-4 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700/50 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all cursor-pointer"
    >
      {/* Date Badge */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center w-12 py-1 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700">
        <span className="text-[10px] font-black text-red-600 uppercase">New</span>
        <span className="text-[11px] font-bold text-slate-400 leading-none">{month}</span>
        <span className="text-sm font-black text-slate-900 dark:text-white leading-tight">{day}</span>
        <span className="text-[10px] font-bold text-slate-400 leading-none">{year}</span>
      </div>

      <div className="flex-grow min-w-0">
        {/* Agency Tag */}
        <div className="flex items-center gap-2 mb-1">
          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider ${listing.jobType === 'State' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'}`}>
            {listing.jobType || 'Central'} Govt
          </span>
          <span className="text-[9px] font-bold text-slate-400 uppercase truncate">
            {listing.organization}
          </span>
        </div>

        <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-3">
          {listing.title}
        </h3>
        
        <div className="mt-2 flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-400 text-[9px] font-bold">
            <FileText size={10} /> Verified Board Update
          </span>
        </div>
      </div>
      
      <div className="flex-shrink-0 self-center">
        <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors" />
      </div>
    </div>
  );
};

export default ListingCard;
