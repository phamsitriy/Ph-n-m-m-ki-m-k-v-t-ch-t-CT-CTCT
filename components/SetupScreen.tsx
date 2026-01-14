
import React from 'react';
import { InventoryInfo } from '../types';
import { APP_TITLE, APP_SLOGAN } from '../constants';

interface SetupScreenProps {
  info: InventoryInfo;
  setInfo: (info: InventoryInfo) => void;
  onComplete: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ info, setInfo, onComplete }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-2xl overflow-hidden border-t-4 border-red-700">
        <div className="p-8 bg-red-700 text-white text-center">
          <i className="fa-solid fa-building-shield text-5xl mb-4 text-yellow-400"></i>
          <h1 className="text-3xl font-bold mb-2 uppercase">{APP_TITLE}</h1>
          <p className="text-red-100 italic">{APP_SLOGAN}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-1">Tên Đơn vị</label>
              <input
                required
                type="text"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Ví dụ: Trung đoàn 1"
                value={info.unitName}
                onChange={e => setInfo({...info, unitName: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Cấp đơn vị</label>
              <select
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                value={info.unitLevel}
                onChange={e => setInfo({...info, unitLevel: e.target.value})}
              >
                <option>Đại đội</option>
                <option>Tiểu đoàn</option>
                <option>Trung đoàn</option>
                <option>Lữ đoàn</option>
                <option>Sư đoàn</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Thời điểm kiểm kê</label>
              <input
                required
                type="date"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                value={info.inventoryDate}
                onChange={e => setInfo({...info, inventoryDate: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Người phụ trách nhập liệu</label>
              <input
                required
                type="text"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Họ và tên"
                value={info.staffName}
                onChange={e => setInfo({...info, staffName: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Chức vụ</label>
              <input
                required
                type="text"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="Ví dụ: Trợ lý Tuyên huấn"
                value={info.position}
                onChange={e => setInfo({...info, position: e.target.value})}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-[0.98] mt-4"
          >
            BẮT ĐẦU KIỂM KÊ
          </button>
        </form>
      </div>
    </div>
  );
};

export default SetupScreen;
