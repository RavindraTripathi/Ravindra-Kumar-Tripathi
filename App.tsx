
import React, { useState, useEffect, useMemo } from 'react';
import HeaderComp from './components/Header';
import FooterComp from './components/Footer';
import ListingCard from './components/ListingCard';
import SectionHeader from './components/SectionHeader';
import DetailModal from './components/DetailModal';
import { MOCK_DATA, CATEGORIES, QUALIFICATIONS } from './constants';
import { Listing, SearchFilters, Theme, Category } from './types';
import { Briefcase, FileText, Award, RefreshCw, Zap, Star, Search, GraduationCap, Landmark, Megaphone, Activity, ShieldCheck, History, Key, Globe, Link as LinkIcon, ListFilter } from 'lucide-react';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [data, setData] = useState<Listing[]>(MOCK_DATA);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'All',
    jobType: 'All',
    qualification: 'All'
  });
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string>(new Date().toLocaleTimeString());

  // Automatic Real-Time Sync
  useEffect(() => {
    handleAutoCrawl();
    const interval = setInterval(() => {
      handleAutoCrawl();
    }, 5 * 60 * 1000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleAutoCrawl = async () => {
    setIsSyncing(true);
    const latestItems = await geminiService.crawlLatestUpdates();
    if (latestItems && latestItems.length > 0) {
      setData(prev => {
        const validNewItems = latestItems.filter(li => 
          !prev.some(p => p.title === li.title)
        );
        return [...validNewItems, ...prev];
      });
    }
    setLastSync(new Date().toLocaleTimeString());
    setIsSyncing(false);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
  }, [data]);

  const filteredData = useMemo(() => {
    return sortedData.filter(item => {
      const matchesQuery = item.title.toLowerCase().includes(filters.query.toLowerCase()) || 
                          item.organization.toLowerCase().includes(filters.query.toLowerCase());
      const matchesCategory = filters.category === 'All' || item.category === filters.category;
      const matchesJobType = filters.jobType === 'All' || item.jobType === filters.jobType;
      
      return matchesQuery && matchesCategory && matchesJobType;
    });
  }, [sortedData, filters]);

  const jobs = filteredData.filter(d => d.category === 'Jobs' || d.category === 'Syllabus');
  const admitCards = filteredData.filter(d => d.category === 'AdmitCards');
  const resultsAndKeys = filteredData.filter(d => d.category === 'Results' || d.category === 'AnswerKeys');

  const QUICK_LINKS = [
    { name: 'SSC', url: 'https://ssc.gov.in' },
    { name: 'UPSC', url: 'https://upsc.gov.in' },
    { name: 'IBPS', url: 'https://ibps.in' },
    { name: 'NTA', url: 'https://nta.ac.in' },
    { name: 'Railways', url: 'https://indianrailways.gov.in' },
  ];

  const getCategoryTitle = (cat: Category | 'All') => {
    switch (cat) {
      case 'Jobs': return 'Latest Jobs & Notifications';
      case 'AdmitCards': return 'Official Admit Cards';
      case 'Results': return 'Exam Results & Selection Lists';
      case 'AnswerKeys': return 'Provisional & Final Answer Keys';
      case 'Syllabus': return 'Exam Syllabus & Pattern';
      default: return 'Pan-India Recruitment Dashboard';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <HeaderComp 
        theme={theme} 
        toggleTheme={toggleTheme} 
        filters={filters} 
        setFilters={setFilters} 
      />

      <main className="flex-grow">
        {/* News Ticker */}
        <div className="bg-red-700 text-white overflow-hidden py-2 whitespace-nowrap shadow-md">
          <div className="flex animate-marquee items-center gap-8">
            <span className="flex items-center gap-2 font-black uppercase text-[10px] tracking-tighter bg-white/20 px-3 py-1 rounded-sm">
              <Globe size={12} fill="currentColor" /> REAL-TIME BOARD UPDATES 2026
            </span>
            {sortedData.slice(0, 10).map(item => (
              <span key={item.id} className="text-xs font-bold hover:underline cursor-pointer" onClick={() => setSelectedListing(item)}>
                • <span className="opacity-70">{item.organization}:</span> {item.title}
              </span>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
          .animate-marquee { display: flex; width: fit-content; animation: marquee 60s linear infinite; }
          .animate-marquee:hover { animation-play-state: paused; }
        `}</style>

        {/* Dynamic Header Section */}
        <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
               <div className="flex flex-col text-center lg:text-left">
                <h2 className="text-3xl font-black text-slate-900 dark:text-white flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-3">
                  <span className="flex items-center justify-center lg:justify-start gap-2">
                    <Landmark size={32} className="text-blue-600" /> {getCategoryTitle(filters.category)}
                  </span>
                </h2>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">
                  {filters.category === 'All' 
                    ? 'AUTO-SYNCING SSC, UPSC, IBPS, RRB, NTA & STATE PSCs' 
                    : `SHOWING ALL VERIFIED ${filters.category.toUpperCase()} UPDATES`}
                </p>
                
                {/* Dashboard Quick Links Only on Home */}
                {filters.category === 'All' && (
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-4">
                    {QUICK_LINKS.map(link => (
                      <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-black uppercase text-slate-600 dark:text-slate-300 hover:bg-blue-600 hover:text-white transition-all border border-slate-200 dark:border-slate-700">
                        <LinkIcon size={10} /> {link.name} Official
                      </a>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-6 bg-slate-50 dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl min-w-[300px]">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Verified Engine</span>
                  <span className="text-xs font-mono font-bold dark:text-white flex items-center gap-2 mt-1">
                    <span className={`w-2.5 h-2.5 rounded-full ${isSyncing ? 'bg-blue-500 animate-ping' : 'bg-emerald-500'}`}></span>
                    {isSyncing ? 'SYNCING...' : `LAST SYNC: ${lastSync}`}
                  </span>
                </div>
                <div className="w-px h-10 bg-slate-200 dark:bg-slate-700"></div>
                <button 
                  onClick={handleAutoCrawl} 
                  disabled={isSyncing}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-2xl transition-all shadow-lg shadow-blue-600/20"
                >
                  <RefreshCw size={20} className={isSyncing ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content View */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {filters.category === 'All' ? (
            // DASHBOARD VIEW (3-Columns)
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Column 1: Recruitment */}
              <div className="space-y-4">
                <div className="bg-emerald-600 p-4 rounded-t-3xl flex items-center justify-between text-white shadow-lg">
                  <div className="flex items-center gap-2 font-black uppercase tracking-widest text-sm"><Briefcase size={18} /> New Jobs</div>
                  <button onClick={() => setFilters({...filters, category: 'Jobs'})} className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded uppercase">View All</button>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-b-3xl min-h-[500px] shadow-sm">
                  {jobs.slice(0, 10).map(item => <ListingCard key={item.id} listing={item} onClick={setSelectedListing} />)}
                </div>
              </div>

              {/* Column 2: Admit Cards */}
              <div className="space-y-4">
                <div className="bg-amber-500 p-4 rounded-t-3xl flex items-center justify-between text-white shadow-lg">
                  <div className="flex items-center gap-2 font-black uppercase tracking-widest text-sm"><Award size={18} /> Admit Cards</div>
                  <button onClick={() => setFilters({...filters, category: 'AdmitCards'})} className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded uppercase">View All</button>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-b-3xl min-h-[500px] shadow-sm">
                  {admitCards.slice(0, 10).map(item => <ListingCard key={item.id} listing={item} onClick={setSelectedListing} />)}
                </div>
              </div>

              {/* Column 3: Results */}
              <div className="space-y-4">
                <div className="bg-blue-600 p-4 rounded-t-3xl flex items-center justify-between text-white shadow-lg">
                  <div className="flex items-center gap-2 font-black uppercase tracking-widest text-sm"><Key size={18} /> Results</div>
                  <button onClick={() => setFilters({...filters, category: 'Results'})} className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded uppercase">View All</button>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-b-3xl min-h-[500px] shadow-sm">
                  {resultsAndKeys.slice(0, 10).map(item => <ListingCard key={item.id} listing={item} onClick={setSelectedListing} />)}
                </div>
              </div>
            </div>
          ) : (
            // CATEGORY FULL LISTING VIEW (Single Column Detailed)
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
                    <ListFilter size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Showing {filteredData.length} Announcements</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase">Filtered by Category: {filters.category}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                {filteredData.length > 0 ? (
                  <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredData.map(item => (
                      <ListingCard key={item.id} listing={item} onClick={setSelectedListing} />
                    ))}
                  </div>
                ) : (
                  <div className="py-24 text-center">
                    <History size={48} className="mx-auto text-slate-200 dark:text-slate-800 mb-4" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest">No notifications found for this category.</p>
                    <button 
                      onClick={() => setFilters({ ...filters, category: 'All' })}
                      className="mt-4 text-blue-600 font-bold hover:underline"
                    >
                      Return to Dashboard
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      <FooterComp />
      <DetailModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
    </div>
  );
};

export default App;
