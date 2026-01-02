import React from 'react';
import { LayoutDashboard, MessageSquare, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { View } from '../App'; // Assuming View type is exported from App.tsx

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isCollapsed, onToggleCollapse }) => {
  const menuItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'questions' as View, label: 'Questions', icon: MessageSquare },
  ];

  return (
    <div className={`bg-white border-r border-neutral-200 h-screen flex flex-col shrink-0 transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Logo / Header */}
      
      
      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-2">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors duration-200 ${isCollapsed ? 'justify-center' : ''} ${
                    isActive
                      ? 'bg-primary-50 text-primary-600 font-semibold'
                      : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800'
                  }`}
                >
                  <Icon size={20} className="shrink-0" />
                  <span className={`overflow-hidden whitespace-nowrap ${isCollapsed ? 'hidden' : 'inline'}`}>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Collapse Toggle & Footer */}
      <div className="p-2 border-t border-neutral-200">
         <button
            onClick={onToggleCollapse}
            className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors duration-200 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-800 ${isCollapsed ? 'justify-center' : ''}`}
          >
            {isCollapsed ? <ChevronsRight size={20} className="shrink-0"/> : <ChevronsLeft size={20} className="shrink-0" />}
            <span className={`overflow-hidden whitespace-nowrap ${isCollapsed ? 'hidden' : 'inline'}`}>Collapse</span>
          </button>
      </div>
    </div>
  );
};

export default Sidebar;