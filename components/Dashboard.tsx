
import React, { useMemo } from 'react';
import { AssetItem, AssetGroup } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';

interface DashboardProps {
  assets: AssetItem[];
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#7c3aed'];

const Dashboard: React.FC<DashboardProps> = ({ assets }) => {
  const groupStats = useMemo(() => {
    return Object.values(AssetGroup).map(group => {
      const groupAssets = assets.filter(a => a.group === group);
      return {
        name: group.split('. ')[1],
        prev: groupAssets.reduce((sum, a) => sum + a.prevQuantity, 0),
        current: groupAssets.reduce((sum, a) => sum + a.currentQuantity, 0)
      };
    });
  }, [assets]);

  const qualityStats = useMemo(() => {
    const totals = { l1: 0, l2: 0, l3: 0, l4: 0, l5: 0 };
    assets.forEach(a => {
      totals.l1 += a.quality.l1;
      totals.l2 += a.quality.l2;
      totals.l3 += a.quality.l3;
      totals.l4 += a.quality.l4;
      totals.l5 += a.quality.l5;
    });
    return [
      { name: 'Cấp 1 (Tốt)', value: totals.l1 },
      { name: 'Cấp 2 (Khá)', value: totals.l2 },
      { name: 'Cấp 3 (TB)', value: totals.l3 },
      { name: 'Cấp 4 (Kém)', value: totals.l4 },
      { name: 'Cấp 5 (Hỏng)', value: totals.l5 },
    ].filter(v => v.value > 0);
  }, [assets]);

  const SummaryCard = ({ title, value, icon, color }: { title: string, value: number, icon: string, color: string }) => (
    <div className={`bg-white p-6 rounded-xl shadow border-l-4 ${color}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color.replace('border-', 'bg-opacity-10 bg-')}`}>
          <i className={`fa-solid ${icon} text-xl ${color.replace('border-', 'text-')}`}></i>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-gray-800">Bảng điều khiển Thống kê</h1>
        <p className="text-gray-500">Tổng hợp dữ liệu thực tế kiểm kê</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <SummaryCard 
          title="Tổng trang bị" 
          value={assets.reduce((sum, a) => sum + a.currentQuantity, 0)} 
          icon="fa-boxes-stacked" 
          color="border-blue-600" 
        />
        <SummaryCard 
          title="Chất lượng Tốt (L1)" 
          value={assets.reduce((sum, a) => sum + a.quality.l1, 0)} 
          icon="fa-circle-check" 
          color="border-green-600" 
        />
        <SummaryCard 
          title="Đã xuống cấp (L3-L5)" 
          value={assets.reduce((sum, a) => sum + (a.quality.l3 + a.quality.l4 + a.quality.l5), 0)} 
          icon="fa-circle-exclamation" 
          color="border-yellow-600" 
        />
        <SummaryCard 
          title="Biến động (Tăng/Giảm)" 
          value={assets.reduce((sum, a) => sum + (a.currentQuantity - a.prevQuantity), 0)} 
          icon="fa-arrow-right-arrow-left" 
          color="border-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow h-[400px]">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <i className="fa-solid fa-chart-simple text-blue-600"></i>
            So sánh số lượng theo Nhóm
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={groupStats}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="prev" name="Kỳ trước" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="current" name="Thực tế" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow h-[400px]">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <i className="fa-solid fa-chart-pie text-green-600"></i>
            Tỷ lệ phân cấp chất lượng
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={qualityStats}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {qualityStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
