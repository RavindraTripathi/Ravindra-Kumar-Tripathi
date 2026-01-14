
import React from 'react';
import { Send, Twitter, Facebook, Youtube, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-blue-600">GovPath</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              Your trusted partner for the latest government job notifications, admit cards, results, and exam preparation material. We help students achieve their career goals.
            </p>
            <div className="flex gap-4">
              <Twitter size={20} className="text-slate-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Facebook size={20} className="text-slate-400 hover:text-blue-600 cursor-pointer transition-colors" />
              <Youtube size={20} className="text-slate-400 hover:text-red-500 cursor-pointer transition-colors" />
              <Github size={20} className="text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Latest Online Form</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Official Results</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Download Admit Cards</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Previous Year Papers</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Answer Keys 2024</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500 dark:text-slate-400">
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">About GovPath</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-blue-600 cursor-pointer transition-colors">Disclaimer</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-slate-900 dark:text-white">Alerts via Telegram</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400">Join 500,000+ students and get instant updates on your phone.</p>
            <button className="w-full flex items-center justify-center gap-2 bg-[#229ED9] text-white py-3 px-6 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-sky-500/20">
              <Send size={18} /> Join Telegram
            </button>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-600">
            &copy; {new Date().getFullYear()} GovPath Technologies Pvt Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-slate-400 dark:text-slate-600">Proudly made for students.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
