import React, { useEffect, useState } from 'react';
import { Search, Coffee, LogIn, TrendingUp, Users, Ship, Briefcase, Filter } from 'lucide-react';
import { MOCK_STATS } from '../constants';

// Helper component for counting up numbers
const CountUp = ({ end, duration = 2000 }: { end: number, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function (easeOutExpo) for cinematic feel
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(ease * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <>{count}</>;
};

const Header: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative bg-navy-950 text-white overflow-hidden">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
           src="https://cdn.pkt.pl/f-43724-praca-na-morzu-jak-zostac-marynarzem.jpg" 
           alt="Ocean Horizon" 
           className="w-full h-full object-cover opacity-90 scale-105 transition-transform duration-[20s] ease-linear hover:scale-110"
        />
        {/* Modern Gradient Overlay - Navy Only, No White */}
        {/* Vertical: Dark top, semi-transparent middle, dark bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/95 via-navy-900/40 to-navy-950"></div>
        {/* Horizontal: Dark left (for text), transparent right (for image) */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/60 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
           <div className="flex items-center gap-4">
              {/* Language Switcher - Sleek */}
              <div className="flex bg-white/10 rounded-full p-1 backdrop-blur-sm">
                <button className="w-8 h-5 rounded-full overflow-hidden hover:opacity-100 opacity-80 transition-all shadow-sm">
                    <img src="https://flagcdn.com/gb.svg" alt="EN" className="w-full h-full object-cover" />
                </button>
                <div className="w-px bg-white/20 mx-1"></div>
                <button className="w-8 h-5 rounded-full overflow-hidden ring-1 ring-white/30 shadow-sm">
                    <img src="https://flagcdn.com/pl.svg" alt="PL" className="w-full h-full object-cover" />
                </button>
              </div>
           </div>

           <div className="flex items-center gap-4">
              {/* Equalized Buttons */}
              <button className="hidden sm:flex h-10 items-center gap-2 px-5 text-sm font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-all">
                <Coffee className="w-4 h-4" />
                <span>Postaw kawę</span>
              </button>
              <button className="flex h-10 items-center gap-2 px-5 bg-white text-navy-900 text-sm font-bold rounded-xl hover:bg-ocean-50 transition-all shadow-lg shadow-white/5">
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Strefa Marynarza</span>
              </button>
           </div>
        </div>

        {/* Hero Content */}
        <div className="px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text & Search */}
          <div className="space-y-8">
            <div className={`transition-all duration-1000 ease-out transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ocean-500/10 border border-ocean-500/20 text-ocean-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <span className="w-2 h-2 rounded-full bg-ocean-400 animate-pulse"></span>
                    Wiodący portal pracy
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
                  Dołącz do <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-400 to-white">elitarnej załogi</span>
                </h1>
            </div>
            
            <p className={`text-lg text-slate-300 max-w-xl leading-relaxed drop-shadow-md transition-all duration-1000 delay-200 ease-out transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Łączymy profesjonalistów z najlepszymi armatorami. Znajdź kontrakt dopasowany do Twoich kwalifikacji w mniej niż 24h.
            </p>

            {/* Modern Search Input */}
            <div className={`bg-white p-2 rounded-2xl shadow-2xl shadow-navy-950/50 max-w-lg transform hover:scale-[1.01] transition-all duration-1000 delay-300 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <div className="flex items-center">
                    <div className="pl-4 text-slate-400">
                        <Search className="w-6 h-6" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Stanowisko, statek, firma..." 
                        className="w-full px-4 py-4 text-slate-800 placeholder-slate-400 font-medium focus:outline-none bg-transparent"
                    />
                    <button className="hidden sm:block px-8 py-3.5 bg-navy-900 hover:bg-ocean-600 text-white font-bold rounded-xl transition-colors shadow-lg">
                        SZUKAJ
                    </button>
                </div>
                {/* Mobile Button */}
                <button className="sm:hidden w-full mt-2 px-6 py-3 bg-navy-900 text-white font-bold rounded-xl">
                    SZUKAJ
                </button>
            </div>

            {/* Quick Filters */}
            <div className={`flex flex-wrap gap-2 text-sm transition-all duration-1000 delay-500 ease-out transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <span className="text-slate-400 py-1.5 drop-shadow-sm">Popularne:</span>
                {['Offshore', 'Tankowce', 'Wind Farm', 'Cook'].map(tag => (
                    <button key={tag} className="px-3 py-1.5 rounded-lg bg-navy-900/50 hover:bg-navy-800/80 border border-white/10 text-slate-300 transition-colors text-xs font-medium backdrop-blur-sm">
                        {tag}
                    </button>
                ))}
            </div>
          </div>

          {/* Right Column: Floating Glass Cards Stats */}
          <div className="hidden lg:grid grid-cols-2 gap-4 relative">
             {/* Decorative Background Blur */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-ocean-500/10 blur-[100px] rounded-full pointer-events-none"></div>

             <div className="space-y-4 mt-12">
                <StatCard 
                    label="Użytkowników" 
                    value={MOCK_STATS.users} 
                    growth={MOCK_STATS.usersGrowth}
                    icon={Users}
                    delay="0"
                />
                <StatCard 
                    label="Ofert Pracy" 
                    value={MOCK_STATS.offers} 
                    growth={MOCK_STATS.offersGrowth}
                    icon={Briefcase}
                    delay="100"
                    highlight
                />
             </div>
             <div className="space-y-4">
                <StatCard 
                    label="Firm i Agencji" 
                    value={MOCK_STATS.agencies} 
                    growth={MOCK_STATS.agenciesGrowth}
                    icon={Ship}
                    delay="200"
                />
                
                {/* CTA Card */}
                <div className={`glass-hero p-6 rounded-2xl border border-white/10 text-center flex flex-col items-center justify-center gap-3 transition-all duration-1000 delay-700 ease-out transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-ocean-400 to-ocean-600 flex items-center justify-center text-white shadow-lg shadow-ocean-500/30">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="font-bold text-white text-lg">Rozwiń karierę</div>
                        <div className="text-xs text-slate-400">Dołącz do najlepszych</div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Filter Strip (visual connector to content) */}
      <div className="relative z-10 bg-navy-900/30 border-t border-white/5 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 py-4 flex overflow-x-auto gap-6 hide-scrollbar">
             <button className="flex items-center gap-2 text-white font-medium hover:text-ocean-400 transition-colors whitespace-nowrap">
                <Filter className="w-4 h-4" />
                Wszystkie filtry
             </button>
             <div className="w-px bg-white/10 h-6"></div>
             {['Dział Pokładowy', 'Dział Maszynowy', 'Hotel / Catering', 'Offshore', 'Stocznia'].map((dept) => (
                 <button key={dept} className="text-slate-300 hover:text-white text-sm font-medium transition-colors whitespace-nowrap">
                    {dept}
                 </button>
             ))}
          </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, growth, icon: Icon, highlight = false, delay }: any) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger entrance animation
        const timer = setTimeout(() => setIsVisible(true), 100 + parseInt(delay));
        return () => clearTimeout(timer);
    }, [delay]);

    return (
        <div 
            className={`p-6 rounded-2xl border backdrop-blur-md transition-all duration-700 ease-out hover:-translate-y-1 ${
                highlight 
                ? 'bg-white/10 border-white/20 shadow-xl shadow-black/20' 
                : 'bg-navy-900/60 border-white/5 hover:bg-navy-900/80'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl ${highlight ? 'bg-white text-navy-900' : 'bg-white/5 text-slate-300'}`}>
                    <Icon className="w-5 h-5" />
                </div>
                {growth > 0 && (
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-full border border-green-500/20">
                        +<CountUp end={growth} duration={1000} /> <span className="hidden sm:inline">DZISIAJ</span>
                    </span>
                )}
            </div>
            <div>
                <div className="text-3xl font-bold text-white mb-1 tracking-tight">
                    <CountUp end={value} />
                </div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</div>
            </div>
        </div>
    );
};

export default Header;