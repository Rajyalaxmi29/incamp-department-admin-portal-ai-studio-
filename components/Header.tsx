
import React, { useContext } from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { AuthContext } from '../App';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const auth = useContext(AuthContext);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 z-10 shrink-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="relative group hidden sm:block">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search statements..."
            className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-48 md:w-64 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="text-right hidden md:block">
          <p className="text-sm font-semibold text-slate-900 leading-none mb-1">{auth?.user?.department}</p>
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{auth?.user?.institution}</p>
        </div>

        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-2 md:gap-3 md:pl-6 md:border-l md:border-slate-200">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-bold text-slate-900 leading-none mb-1">{auth?.user?.name}</p>
            <p className="text-[10px] text-blue-600 font-black uppercase">Dept Admin</p>
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-700 font-bold border border-blue-200">
            {auth?.user?.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
