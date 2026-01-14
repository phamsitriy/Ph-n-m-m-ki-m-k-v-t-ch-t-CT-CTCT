
import React from 'react';
import { ViewState, InventoryInfo } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  info: InventoryInfo;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, info }) => {
  const menuItems = [
    { id: 'input', label: 'Nhập liệu kiểm kê', icon: 'fa-edit' },
    { id: 'dashboard', label: 'Thống kê số liệu', icon: 'fa-chart-pie' },
    { id: 'report', label: 'Báo cáo - Xuất biểu', icon: 'fa-file-contract' },
    { id: 'setup', label: 'Cấu hình đợt', icon: 'fa-cog' },
  ];

  return (
    <aside className="w-72 bg-red-950 text-white flex flex-col no-print">
      <div className="p-6 border-b border-red-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center text-red-950 text-xl font-bold">
            <i className="fa-solid fa-star"></i>
          </div>
          <h2 className="text-lg font-bold leading-tight">CTĐ–CTCT<br/>Inventory</h2>
        </div>
        <div className="bg-red-900/50 p-3 rounded text-xs">
          <p className="font-bold text-yellow-500 uppercase">{info.unitName}</p>
          <p className="opacity-70">{info.staffName}</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewState)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              currentView === item.id 
                ? 'bg-yellow-500 text-red-950 font-bold shadow-lg' 
                : 'hover:bg-red-800/50 text-gray-300'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-6`}></i>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 text-[10px] text-center opacity-40">
        &copy; 2025 Military Digitalization Project
      </div>
    </aside>
  );
};

export default Sidebar;
