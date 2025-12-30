import React from 'react';
import { MENU_ITEMS } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-white flex flex-col border-r border-slate-200 z-50 transition-all duration-300 shadow-xl shadow-slate-200/50 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Logo Area */}
      <div className="h-28 flex items-center justify-center border-b border-slate-50 bg-white relative transition-all duration-300">
        <div className="flex items-center gap-3">
             <img 
               src="https://www.pracanamorzu.com/images/logo-pnm.png" 
               alt="PnM" 
               className={`object-contain transition-all duration-300 ${isCollapsed ? 'h-12 w-auto' : 'h-20 w-auto'}`}
             />
        </div>
        
        {/* Collapse Toggle */}
        <button
            onClick={onToggle}
            className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white border border-slate-200 text-slate-400 hover:text-ocean-600 rounded-full p-1.5 shadow-md hover:shadow-lg transition-all z-50"
        >
            {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto custom-scrollbar py-6">
        <nav className="space-y-1.5 px-3">
          {MENU_ITEMS.map((item) => {
            // Simulate active state for 'Praca na morzu' (id: sea)
            const isActive = item.id === 'sea';
            
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all duration-200 relative ${
                    isActive 
                    ? 'bg-sky-50 text-sky-600' 
                    : 'text-slate-500 hover:bg-sky-50 hover:text-sky-600'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon
                  className={`flex-shrink-0 w-5 h-5 transition-colors duration-200 ${
                    item.badge ? 'text-blue-600' : (isActive ? 'text-sky-600' : 'text-slate-400 group-hover:text-sky-600')
                  } ${isCollapsed ? 'mx-auto' : 'mr-3'}`}
                />
                
                {!isCollapsed && <span className="flex-1 truncate group-hover:translate-x-1 transition-transform">{item.label}</span>}
                
                {!isCollapsed && item.badge && (
                  <span
                    className={`${item.badgeColor} ml-auto inline-block py-0.5 px-2 text-[10px] font-bold text-white rounded-md uppercase tracking-wider shadow-sm`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Collapsed Badge Indicator */}
                {isCollapsed && item.badge && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white"></div>
                )}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      {!isCollapsed && (
        <div className="p-6 border-t border-slate-50 bg-slate-50/50">
            <div className="text-xs text-slate-400 text-center font-medium">
            &copy; 2026 PnM Portal
            </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;