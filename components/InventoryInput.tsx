
import React from 'react';
import { AssetItem, AssetGroup } from '../types';

interface InventoryInputProps {
  assets: AssetItem[];
  onUpdateAsset: (asset: AssetItem) => void;
  onAddAsset: (group: AssetGroup) => void;
}

const InventoryInput: React.FC<InventoryInputProps> = ({ assets, onUpdateAsset, onAddAsset }) => {
  const groups = Object.values(AssetGroup);

  const handleQualityChange = (asset: AssetItem, level: string, value: string) => {
    const numValue = parseInt(value) || 0;
    onUpdateAsset({
      ...asset,
      quality: {
        ...asset.quality,
        [level]: numValue
      }
    });
  };

  const handleQuickAction = (asset: AssetItem, action: 'keep' | 'empty') => {
    if (action === 'keep') {
      onUpdateAsset({ ...asset, currentQuantity: asset.prevQuantity });
    } else {
      onUpdateAsset({ ...asset, currentQuantity: 0 });
    }
  };

  return (
    <div className="space-y-12">
      {groups.map((group) => (
        <section key={group} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="bg-gray-100 px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-red-900">{group}</h2>
            <button 
              onClick={() => onAddAsset(group)}
              className="text-sm bg-white border border-red-700 text-red-700 px-3 py-1 rounded hover:bg-red-50 transition"
            >
              <i className="fa-solid fa-plus mr-1"></i> Thêm vật tư
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs font-bold border-b">
                <tr>
                  <th className="px-4 py-3 w-48">Tên vật tư</th>
                  <th className="px-4 py-3 w-32">Số lượng</th>
                  <th className="px-4 py-3 w-24">Năm cấp</th>
                  <th className="px-4 py-3 w-32">Nguồn gốc</th>
                  <th className="px-4 py-3 text-center">Phân cấp chất lượng (L1-L5)</th>
                  <th className="px-4 py-3 w-40">Ghi chú</th>
                  <th className="px-4 py-3 w-20"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {assets.filter(a => a.group === group).map((asset) => (
                  <tr key={asset.id} className="hover:bg-blue-50/30 transition">
                    <td className="px-4 py-4">
                      <input 
                        className="font-medium bg-transparent border-none focus:ring-0 w-full"
                        value={asset.name}
                        onChange={e => onUpdateAsset({...asset, name: e.target.value})}
                      />
                    </td>
                    <td className="px-4 py-4 space-y-1">
                      <div className="flex items-center text-[10px] text-gray-500">
                        <span className="w-12">Kỳ trước:</span>
                        <input 
                          type="number" 
                          className="w-12 border-b border-gray-200 bg-transparent px-1"
                          value={asset.prevQuantity}
                          onChange={e => onUpdateAsset({...asset, prevQuantity: parseInt(e.target.value) || 0})}
                        />
                      </div>
                      <div className="flex items-center">
                        <span className="w-12 text-[10px] text-red-600 font-bold">Thực tế:</span>
                        <input 
                          type="number" 
                          className="w-12 border rounded px-1 font-bold text-blue-700"
                          value={asset.currentQuantity}
                          onChange={e => onUpdateAsset({...asset, currentQuantity: parseInt(e.target.value) || 0})}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        placeholder="2020, 2022"
                        className="w-full text-xs p-1 border rounded"
                        value={asset.issueYears}
                        onChange={e => onUpdateAsset({...asset, issueYears: e.target.value})}
                      />
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        className="w-full text-xs p-1 border rounded"
                        value={asset.source}
                        onChange={e => onUpdateAsset({...asset, source: e.target.value as any})}
                      >
                        <option value="">-- Chọn --</option>
                        <option value="superior">Trên cấp</option>
                        <option value="self">Tự mua sắm</option>
                        <option value="gift">Tặng phẩm</option>
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-center gap-1">
                        {['l1', 'l2', 'l3', 'l4', 'l5'].map((l) => (
                          <div key={l} className="flex flex-col items-center">
                            <label className="text-[10px] font-bold uppercase">{l}</label>
                            <input 
                              type="number"
                              className="w-8 h-8 text-center text-xs border rounded p-0"
                              value={asset.quality[l as keyof typeof asset.quality]}
                              onChange={e => handleQualityChange(asset, l, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                      {/* Fix: Added explicit typing for reduce to avoid 'unknown' operator error */}
                      {Object.values(asset.quality).reduce((a: number, b: number) => a + b, 0) !== asset.currentQuantity && asset.currentQuantity > 0 && (
                        <p className="text-[9px] text-red-500 mt-1 text-center">Lệch tổng chất lượng</p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        className="w-full text-xs p-1 border rounded"
                        value={asset.notes}
                        onChange={e => onUpdateAsset({...asset, notes: e.target.value})}
                      >
                        <option value="">Bình thường</option>
                        <option value="Hư hỏng">Hư hỏng</option>
                        <option value="Mất, thiếu">Mất, thiếu</option>
                        <option value="Đề nghị sửa chữa">Đề nghị sửa chữa</option>
                        <option value="Đề nghị bổ sung">Đề nghị bổ sung</option>
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        <button 
                          onClick={() => handleQuickAction(asset, 'keep')}
                          title="Giữ nguyên"
                          className="text-[10px] bg-blue-100 text-blue-700 px-1 py-0.5 rounded hover:bg-blue-200"
                        >
                          Giữ
                        </button>
                        <button 
                          onClick={() => handleQuickAction(asset, 'empty')}
                          title="Không có"
                          className="text-[10px] bg-gray-100 text-gray-700 px-1 py-0.5 rounded hover:bg-gray-200"
                        >
                          Trống
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};

export default InventoryInput;
