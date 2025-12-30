import React from 'react';
import { Job } from '../types';
import { Bookmark, ArrowRight, X, ArrowUpRight } from 'lucide-react';

interface JobCardProps {
  job: Job;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onOpenDetails: () => void;
  onApply: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isExpanded, onToggleExpand, onOpenDetails, onApply }) => {
  const isDeck = job.department === 'DECK';
  const isCatering = job.department === 'CATERING';
  
  return (
    <div 
      className={`group relative bg-white rounded-2xl border shadow-sm transition-all duration-300 overflow-hidden
        ${isExpanded ? 'border-ocean-200 shadow-xl shadow-ocean-100' : 'border-slate-100 hover:shadow-md cursor-pointer'}
      `}
      onClick={!isExpanded ? onToggleExpand : undefined}
    >
      {/* URGENT Badge */}
      {job.isUrgent && (
          <div className="absolute top-0 left-0 bg-green-600 text-white text-[10px] font-bold px-3 py-1 rounded-br-lg z-10 shadow-sm animate-pulse">
            URGENT
          </div>
      )}

      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6 relative">
            
            {/* Logo & Company Section */}
            <div className="flex-shrink-0 flex flex-col items-center justify-start gap-2 md:w-24">
                <div className="w-20 h-20 rounded-xl bg-white border border-slate-100 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <img 
                        src={job.companyLogoUrl} 
                        alt={job.companyName} 
                        className="w-full h-full object-contain"
                    />
                </div>
                {job.companyName && (
                    <span className="text-[10px] font-bold text-slate-700 text-center uppercase tracking-tight leading-tight max-w-[100px] hidden md:block">
                        {job.companyName}
                    </span>
                )}
            </div>

            {/* Main Header Content */}
            <div className="flex-1 min-w-0 pr-10">
                <div className="flex flex-col h-full justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            {/* Department Pill */}
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                isDeck 
                                ? 'bg-blue-500 text-white' 
                                : isCatering 
                                ? 'bg-emerald-500 text-white' 
                                : 'bg-slate-200 text-slate-600'
                            }`}>
                                {job.department}
                            </span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-ocean-600 transition-colors mb-2 leading-tight">
                            {job.title}
                        </h3>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 text-sm text-slate-600">
                             <div className="flex items-center gap-2">
                                <span className="text-slate-400 font-medium text-xs uppercase tracking-wide">Długość kontraktu:</span>
                                <span className="font-semibold text-slate-800">{job.contractLength}</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <span className="text-slate-400 font-medium text-xs uppercase tracking-wide">Wynagrodzenie:</span>
                                <span className={`font-bold ${job.isSalaryHidden ? 'text-slate-400 select-none blur-[3px]' : 'text-slate-900'}`}>
                                    {job.isSalaryHidden ? '9999 EUR' : job.salary}
                                </span>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Favorite Icon (Absolute Top Right) */}
            <div className="absolute top-0 right-0">
                 <button 
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                    className="p-2 rounded-xl text-slate-400 hover:text-ocean-500 hover:bg-ocean-50 transition-colors"
                >
                    <Bookmark className="w-6 h-6" />
                </button>
            </div>
        </div>
        
        {/* Expand Visual Cue (Only if collapsed) */}
        {!isExpanded && (
            <div className="flex justify-center mt-2 -mb-4">
                <ArrowRight className="w-4 h-4 text-slate-300 rotate-90 group-hover:text-ocean-400 transition-colors" />
            </div>
        )}
      </div>

      {/* EXPANDED SECTION */}
      {isExpanded && (
        <div className="bg-slate-100/80 border-t border-slate-200 p-6 md:p-8 animate-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                
                {/* Column 1 */}
                <div className="space-y-4">
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Długość kontraktu</span>
                        <span className="text-base font-bold text-navy-900">{job.contractLength}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Typ statku</span>
                        <span className="text-base font-medium text-navy-800">{job.vesselType}</span>
                    </div>
                </div>

                {/* Column 2 */}
                <div className="space-y-4">
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Wynagrodzenie</span>
                        <span className={`text-base font-bold ${job.isSalaryHidden ? 'text-slate-400 blur-sm' : 'text-navy-900'}`}>
                             {job.isSalaryHidden ? '9999 EUR' : job.salary}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Agencja</span>
                        <span className="text-base font-medium text-navy-800 uppercase">{job.agency}</span>
                    </div>
                </div>

                {/* Column 3 */}
                <div className="space-y-4">
                     <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Data zamustrowania</span>
                        <span className="text-base font-bold text-navy-900">{job.joinDate}</span>
                    </div>
                </div>

                {/* Column 4 */}
                <div className="space-y-4">
                     <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-500 uppercase mb-1">Rejon pływania</span>
                        <span className="text-base font-bold text-navy-900">{job.location}</span>
                    </div>
                </div>
            </div>

            {/* Actions Footer */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onOpenDetails();
                        }}
                        className="px-6 py-2.5 bg-navy-900 text-white text-sm font-bold rounded-lg hover:bg-navy-800 transition-colors flex items-center gap-2 shadow-lg shadow-navy-900/10"
                    >
                        DOWIEDZ SIĘ WIĘCEJ
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                    
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onApply();
                        }}
                        className="px-6 py-2.5 bg-ocean-600 text-white text-sm font-bold rounded-lg hover:bg-ocean-500 transition-colors shadow-lg shadow-ocean-500/20"
                    >
                        APLIKUJ
                    </button>
                </div>

                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleExpand();
                    }}
                    className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500"
                    title="Zamknij"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default JobCard;