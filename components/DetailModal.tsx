
import React from 'react';
import { X, ExternalLink, Download, Calendar, Info, MapPin, Briefcase } from 'lucide-react';
import { Listing } from '../types';

interface DetailModalProps {
  listing: Listing | null;
  onClose: () => void;
}

const DetailModal: React.FC<DetailModalProps> = ({ listing, onClose }) => {
  if (!listing) return null;

  // Utility to check if a link looks like a valid external URL
  const isValidUrl = (url?: string) => {
    return url && (url.startsWith('http://') || url.startsWith('https://'));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-200">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between bg-slate-50 dark:bg-slate-800/50">
          <div>
            <div className="flex items-center gap-2 mb-2">
               <span className="px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wide bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                {listing.category}
              </span>
              <span className="text-[10px] text-slate-400 font-medium uppercase">{listing.jobType}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{listing.title}</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">{listing.organization}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors text-slate-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 rounded-lg">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">Release Date</p>
                <p className="font-bold text-slate-900 dark:text-white">{new Date(listing.releaseDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 rounded-lg">
                <Briefcase size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase">Department</p>
                <p className="font-bold text-slate-900 dark:text-white">{listing.organization}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Info size={16} /> Notification Details
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {listing.description || 'No detailed description available. Please refer to the official notification link for full details.'}
              </p>
            </section>

            {listing.qualification && listing.qualification.length > 0 && (
              <section>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Eligibility</h3>
                <div className="flex flex-wrap gap-2">
                  {listing.qualification.map((q, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm border border-slate-200 dark:border-slate-700">
                      {q}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-3">
          {isValidUrl(listing.applyLink) && (
            <a 
              href={listing.applyLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-blue-600/20"
            >
              Visit Official Portal <ExternalLink size={18} />
            </a>
          )}
          {isValidUrl(listing.pdfLink) && (
            <a 
              href={listing.pdfLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-600 font-bold py-3 px-6 rounded-xl transition-all"
            >
              View Official PDF <Download size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
