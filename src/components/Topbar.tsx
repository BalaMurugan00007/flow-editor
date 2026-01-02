import React from 'react';
import { Bell, Search, Workflow , UserCircle } from 'lucide-react';
import { View } from '../App'; // Assuming View type is exported from App.tsx

interface TopbarProps {
  currentView: View;
}

const viewTitles: Record<View, string> = {
  dashboard: 'Dashboard Overview',
  questions: 'Question Management',
  'flow-editor': 'Form Flow Editor',
};

const Topbar: React.FC<TopbarProps> = ({ currentView }) => {
  const title = viewTitles[currentView] || 'Dashboard';

  return (
    <header className="bg-white border-b border-neutral-200 h-16 flex items-center justify-between px-6 shrink-0">
      {/* Left section: Form Builder + Page Title */}
      <div className="flex items-center gap-6">
        <div className={`p-4 h-16 flex items-center `}>
         <Workflow size={28} className="text-primary-500 shrink-0" />
         <h1 className={`text-xl font-bold text-neutral-800 ml-3 whitespace-nowrap overflow-hidden `}>Form Builder</h1>
      </div>
        <h1 className="text-lg font-semibold text-neutral-800 ml-10">{title}</h1>
      </div>

      {/* Right section: Search + User Info */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="w-64 pl-10 pr-4 py-2 rounded-lg border border-neutral-200 bg-neutral-50 focus:bg-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          />
        </div>

        {/* Icons & Profile */}
        <div className="flex items-center gap-4">
          <button className="text-neutral-500 hover:text-primary-500 transition-colors p-2 rounded-full hover:bg-neutral-100">
            <Bell size={22} />
          </button>
          <div className="w-px h-6 bg-neutral-200" />
          <div className="flex items-center gap-3">
            <UserCircle className="text-neutral-500" size={32} />
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-neutral-800">Admin User</p>
              <p className="text-xs text-neutral-500">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
