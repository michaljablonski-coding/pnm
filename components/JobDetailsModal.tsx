import React from 'react';
import { Job } from '../types';
import { X, Calendar, MapPin, Ship, Building2, CheckCircle2 } from 'lucide-react';

interface JobDetailsModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
  onApply: (job: Job) => void;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({ job, isOpen, onClose, onApply }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all">
          
          {/* Header */}
          <div className="border-b border-slate-100 p-6 sm:p-8 flex items-start justify-between bg-slate-50/50">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
                <img src={job.companyLogoUrl} alt={job.companyName} className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-sm font-bold text-ocean-600 tracking-wider uppercase mb-1">{job.agency}</div>
                <h2 className="text-2xl font-bold text-slate-900">{job.title}</h2>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                </div>
              </div>
            </div>
            <button 
                onClick={onClose}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3">
            
            {/* Left Column: Key Data */}
            <div className="lg:col-span-1 border-r border-slate-100 bg-slate-50/30 p-6 sm:p-8 space-y-6">
                
                <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Szczegóły kontraktu</h4>
                    <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                            <span className="block text-xs text-slate-500 mb-1">Długość kontraktu</span>
                            <span className="font-semibold text-slate-900">{job.contractLength}</span>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                            <span className="block text-xs text-slate-500 mb-1">Data zaokrętowania</span>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-ocean-500" />
                                <span className="font-semibold text-slate-900">{job.joinDate}</span>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                            <span className="block text-xs text-slate-500 mb-1">Wynagrodzenie</span>
                            <span className={`font-semibold ${job.isSalaryHidden ? 'blur-sm select-none text-slate-400' : 'text-slate-900'}`}>
                                {job.isSalaryHidden ? '9999 EUR' : job.salary}
                            </span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Statek</h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                            <Ship className="w-5 h-5 text-slate-400" />
                            <div>
                                <span className="block text-slate-500 text-xs">Typ statku</span>
                                <span className="font-medium text-slate-900">{job.vesselType}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <Building2 className="w-5 h-5 text-slate-400" />
                            <div>
                                <span className="block text-slate-500 text-xs">Armator</span>
                                <span className="font-medium text-slate-900 line-clamp-1">{job.companyName}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Descriptions */}
            <div className="lg:col-span-2 p-6 sm:p-8 space-y-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                
                <section>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-ocean-500" />
                        Wymagania
                    </h3>
                    <ul className="grid gap-3">
                        {job.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-700">
                                <div className="w-1.5 h-1.5 rounded-full bg-ocean-500 mt-1.5 flex-shrink-0" />
                                {req}
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Doświadczenie</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{job.experience}</p>
                </section>

                <section>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Informacje o armatorze</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{job.shipOwnerInfo}</p>
                </section>

                <section>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Dodatkowe informacje</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{job.additionalInfo}</p>
                </section>

                {/* Mobile/Embedded CTA Space */}
                <div className="h-16 lg:hidden"></div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="border-t border-slate-100 p-6 bg-white flex justify-end">
            <button 
                onClick={() => onApply(job)}
                className="w-full sm:w-auto px-8 py-3 bg-ocean-600 text-white font-bold rounded-xl shadow-lg shadow-ocean-600/20 hover:bg-ocean-700 hover:shadow-ocean-600/30 transition-all transform hover:-translate-y-0.5"
            >
                APLIKUJ TERAZ
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDetailsModal;