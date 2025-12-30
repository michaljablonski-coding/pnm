import React, { useState } from 'react';
import { Job } from '../types';
import { X, Upload, Send } from 'lucide-react';

interface ApplicationModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
}

const ApplicationModal: React.FC<ApplicationModalProps> = ({ job, isOpen, onClose }) => {
  const [useProfileCV, setUseProfileCV] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to send application
    alert('Aplikacja wysłana!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all">
          
          <div className="bg-navy-900 p-6 text-white">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-xl font-bold">Aplikujesz na stanowisko</h2>
                    <p className="text-ocean-400 mt-1 font-medium">{job.title}</p>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Imię i nazwisko</label>
                    <input 
                        type="text" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all"
                        placeholder="np. Jan Kowalski"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Adres e-mail</label>
                    <input 
                        type="email" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all"
                        placeholder="np. jan@example.com"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Numer telefonu</label>
                    <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 outline-none transition-all"
                        placeholder="np. +48 500 000 000"
                    />
                </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer" onClick={() => setUseProfileCV(!useProfileCV)}>
                    <div className="flex h-5 items-center">
                        <input
                            type="checkbox"
                            checked={useProfileCV}
                            onChange={(e) => setUseProfileCV(e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 text-ocean-600 focus:ring-ocean-600"
                        />
                    </div>
                    <div className="text-sm">
                        <label className="font-medium text-slate-900 cursor-pointer">Użyj CV z profilu</label>
                        <p className="text-slate-500">Jeśli nie masz CV w profilu, załącz plik poniżej.</p>
                        {!useProfileCV && (
                            <span className="text-red-500 font-bold text-xs mt-1 block">Brak CV w profilu!</span>
                        )}
                    </div>
                </div>

                {!useProfileCV && (
                     <div className="mt-4 border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors">
                        <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                        <span className="text-sm text-slate-600">Kliknij, aby wgrać plik (PDF, DOCX)</span>
                        <input type="file" className="hidden" />
                     </div>
                )}
            </div>

            <button 
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-navy-900 text-white font-bold rounded-xl hover:bg-navy-800 transition-all shadow-lg shadow-navy-900/20 active:scale-95"
            >
                <Send className="w-4 h-4" />
                Wyślij aplikację
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default ApplicationModal;