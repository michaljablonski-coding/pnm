import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import JobCard from './components/JobCard';
import JobDetailsModal from './components/JobDetailsModal';
import ApplicationModal from './components/ApplicationModal';
import { MOCK_JOBS } from './constants';
import { Job } from './types';
import { Menu, SlidersHorizontal } from 'lucide-react';

const App: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null); // For Modal
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null); // For Inline Accordion
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Handlers
  const handleToggleExpand = (id: string) => {
    setExpandedJobId(prev => prev === id ? null : id);
  };

  const handleOpenDetails = (job: Job) => {
    setSelectedJob(job);
  };

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job); 
    setIsApplicationOpen(true);
  };

  const closeDetails = () => setSelectedJob(null);
  const closeApplication = () => setIsApplicationOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-ocean-500 selection:text-white">
      
      {/* Mobile Menu Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-navy-900 text-white rounded-xl shadow-lg shadow-navy-900/20"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Sidebar */}
      <div className={`fixed inset-0 z-40 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:block transition-transform duration-300 lg:fixed lg:inset-y-0 lg:left-0`}>
        <Sidebar 
            isCollapsed={isSidebarCollapsed} 
            onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} 
        />
      </div>
      
      {/* Overlay */}
      {isMobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-navy-900/50 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content */}
      <main 
        className={`min-h-screen flex flex-col transition-all duration-300 ${
            isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
        }`}
      >
        <Header />
        
        {/* Job Feed Content */}
        <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 -mt-8 relative z-20">
            
            {/* Filters Bar Floating */}
            <div className="bg-white rounded-2xl p-4 shadow-xl shadow-slate-200/50 border border-slate-100 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                    <button className="flex items-center gap-2 px-4 py-2 bg-navy-900 text-white text-sm font-bold rounded-lg shadow-md hover:bg-navy-800 transition-colors">
                        <SlidersHorizontal className="w-4 h-4" />
                        Wszystkie filtry
                    </button>
                    <div className="h-8 w-px bg-slate-200 mx-1"></div>
                    <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">Sortuj:</span>
                    <select className="bg-slate-50 border-none text-sm font-medium text-slate-600 rounded-lg focus:ring-0 cursor-pointer hover:text-ocean-600">
                        <option>Najnowsze</option>
                        <option>Najwyższe wynagrodzenie</option>
                        <option>Pilne</option>
                    </select>
                </div>
                <div className="text-sm text-slate-500 font-medium whitespace-nowrap">
                    Znaleziono <span className="text-ocean-600 font-bold">{MOCK_JOBS.length}</span> ofert
                </div>
            </div>

            <div className="space-y-4">
                {MOCK_JOBS.map((job) => (
                    <JobCard 
                        key={job.id} 
                        job={job} 
                        isExpanded={expandedJobId === job.id}
                        onToggleExpand={() => handleToggleExpand(job.id)}
                        onOpenDetails={() => handleOpenDetails(job)}
                        onApply={() => handleApplyClick(job)}
                    />
                ))}
            </div>

            {/* Pagination / Load More */}
            <div className="mt-12 mb-12 text-center">
                <button className="group px-8 py-3.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-white hover:border-ocean-200 hover:text-ocean-600 hover:shadow-lg hover:shadow-ocean-100 transition-all">
                    <span className="group-hover:mr-2 transition-all">Załaduj więcej ofert</span>
                    <span className="hidden group-hover:inline transition-all">↓</span>
                </button>
            </div>
        </div>
        
        {/* Footer simplified */}
        <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 Praca na Morzu. Wszelkie prawa zastrzeżone.</p>
        </footer>
      </main>

      {/* Modals */}
      {selectedJob && (
        <JobDetailsModal 
            job={selectedJob} 
            isOpen={!!selectedJob && !isApplicationOpen} 
            onClose={closeDetails}
            onApply={() => setIsApplicationOpen(true)}
        />
      )}

      {selectedJob && (
        <ApplicationModal 
            job={selectedJob}
            isOpen={isApplicationOpen}
            onClose={closeApplication}
        />
      )}

    </div>
  );
};

export default App;