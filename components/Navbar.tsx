
import React from 'react';
import { LayoutGrid, PlusSquare, BookOpen, Search, Bell, User, Globe, Dna, Monitor, Clock, TrendingUp } from 'lucide-react';
import { ViewMode } from '../types';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  userXP: number;
  onShowStyleLab?: () => void;
  moodColor?: string;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, userXP, onShowStyleLab, moodColor = '#e50914' }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/10 px-6 py-4 flex items-center justify-between" style={{ borderBottomColor: `${moodColor}20` }}>
      <div className="flex items-center gap-10">
        <h1
          className="text-3xl font-netflix cursor-pointer hover:scale-105 transition-transform animate-pulse"
          style={{ color: moodColor, textShadow: `0 0 20px ${moodColor}40` }}
          onClick={() => onNavigate('home')}
        >
          MANGAix
        </h1>
        <div className="hidden md:flex items-center gap-6">
          <NavItem active={currentView === 'home'} onClick={() => onNavigate('home')}>Home</NavItem>
          <NavItem active={currentView === 'studio'} onClick={() => onNavigate('studio')}>Creator Studio</NavItem>
          <NavItem active={currentView === 'forge'} onClick={() => onNavigate('forge')}>The Forge</NavItem>
          <NavItem active={currentView === 'discovery'} onClick={() => onNavigate('discovery')}>Discovery Hub</NavItem>
          <NavItem active={currentView === 'watch'} onClick={() => onNavigate('watch')}>Watch</NavItem>
          <NavItem active={currentView === 'history'} onClick={() => onNavigate('history')}>History</NavItem>
          <NavItem active={currentView === 'trending'} onClick={() => onNavigate('trending')}>Most Viewed</NavItem>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <NavItem onClick={onShowStyleLab} className="text-red-500 font-bold flex items-center gap-2">
            <Dna className="w-4 h-4" /> Style Lab
          </NavItem>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex flex-col items-end">
          <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Level {Math.floor(userXP / 1000) + 1}</span>
          <div className="w-24 h-1 bg-white/10 rounded-full mt-1 overflow-hidden divine-border">
            <div className="h-full bg-red-600 xp-progress-divine shadow-[0_0_10px_rgba(229,9,20,0.8)]" style={{ width: `${(userXP % 1000) / 10}%`, backgroundColor: moodColor }}></div>
          </div>
        </div>
        <Search className="w-5 h-5 text-gray-300 cursor-pointer hover:text-white" />
        <Bell className="w-5 h-5 text-gray-300 cursor-pointer hover:text-white" />
        <div
          className={`w-8 h-8 rounded-full bg-gradient-to-br from-red-600 to-purple-800 cursor-pointer border-2 ${currentView === 'dashboard' ? 'border-white' : 'border-transparent'}`}
          onClick={() => onNavigate('dashboard')}
        ></div>
      </div>
    </nav>
  );
};

const NavItem: React.FC<{ children: React.ReactNode; active?: boolean; onClick?: () => void; className?: string }> = ({ children, active, onClick, className }) => (
  <button
    onClick={onClick}
    className={`text-sm font-medium transition-colors hover:text-gray-300 ${active ? 'text-white' : 'text-gray-400'} ${className || ''}`}
  >
    {children}
  </button>
);

export default Navbar;
