import React from 'react';
import { HiArrowLeft, HiSearch } from 'react-icons/hi';
import { useStudentResults } from '../../context/StudentResultContext';

interface ResultsNavProps {
  onBack: () => void;
}

const ResultsNav: React.FC<ResultsNavProps> = ({  onBack }) => {
  const {searchTerm,setSearchTerm} = useStudentResults();
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-60 py-4">
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Back Button & Logo */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-bold transition-colors group"
            >
              <div className="p-2 bg-slate-100 rounded-full group-hover:bg-blue-50">
                <HiArrowLeft className="text-xl" />
              </div>
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
            <h1 className="text-lg font-black text-slate-900 truncate">
              Student Records
            </h1>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
            <input
              type="text"
              placeholder="Search student name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 rounded-2xl text-sm font-medium transition-all outline-none"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default ResultsNav;