
import React from 'react';
import { LogOut } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between bg-[#1e144f]/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-500 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
            EG
          </div>
          <span className="text-white font-bold text-xl tracking-wide hidden sm:block">
           
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-white/80 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-indigo-500 pb-1">Home</a>
          <a href="#" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-indigo-500 pb-1">About</a>
          <a href="#" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-indigo-500 pb-1">Courses</a>
          <a href="#" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-indigo-500 pb-1">Community</a>
          <a href="#" className="hover:text-white transition-colors border-b-2 border-transparent hover:border-indigo-500 pb-1">Contact</a>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold uppercase">
            {user.username.charAt(0)}
          </div>
          <span className="text-white font-semibold text-sm hidden md:block">
            {user.username}
          </span>
        </div>
        <button 
          onClick={onLogout}
          className="p-2 text-white/60 hover:text-red-400 transition-colors"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
