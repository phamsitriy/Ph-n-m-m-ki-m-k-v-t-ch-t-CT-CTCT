
import React, { useState, useMemo } from 'react';
import { ViewState, InventoryInfo, AssetItem, AssetGroup } from './types';
import { APP_TITLE, APP_SLOGAN, INITIAL_ASSETS } from './constants';
import SetupScreen from './components/SetupScreen';
import InventoryInput from './components/InventoryInput';
import Dashboard from './components/Dashboard';
import ReportView from './components/ReportView';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('setup');
  const [info, setInfo] = useState<InventoryInfo>({
    unitName: '',
    unitLevel: 'Đại đội',
    inventoryDate: new Date().toISOString().split('T')[0],
    staffName: '',
    position: ''
  });

  const [assets, setAssets] = useState<AssetItem[]>(() => 
    INITIAL_ASSETS.map((item, idx) => ({
      id: `asset-${idx}`,
      name: item.name!,
      group: item.group!,
      prevQuantity: 0,
      currentQuantity: 0,
      issueYears: '',
      source: '',
      quality: { l1: 0, l2: 0, l3: 0, l4: 0, l5: 0 },
      notes: ''
    }))
  );

  const handleUpdateAsset = (updatedAsset: AssetItem) => {
    setAssets(prev => prev.map(a => a.id === updatedAsset.id ? updatedAsset : a));
  };

  const handleAddAsset = (group: AssetGroup) => {
    const newAsset: AssetItem = {
      id: `asset-${Date.now()}`,
      name: 'Vật tư mới',
      group,
      prevQuantity: 0,
      currentQuantity: 0,
      issueYears: '',
      source: '',
      quality: { l1: 0, l2: 0, l3: 0, l4: 0, l5: 0 },
      notes: ''
    };
    setAssets([...assets, newAsset]);
  };

  return (
    <div className="min-h-screen flex bg-gray-50 overflow-hidden">
      {view !== 'setup' && (
        <Sidebar currentView={view} setView={setView} info={info} />
      )}
      
      <main className="flex-1 overflow-y-auto relative p-6">
        <div className="max-w-7xl mx-auto">
          {view === 'setup' && (
            <SetupScreen info={info} setInfo={setInfo} onComplete={() => setView('input')} />
          )}
          
          {view === 'input' && (
            <div className="space-y-6">
              <header className="flex justify-between items-end border-b pb-4 border-red-800">
                <div>
                  <h1 className="text-2xl font-bold text-red-900 uppercase tracking-tight">{APP_TITLE}</h1>
                  <p className="text-gray-600 italic">{APP_SLOGAN}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-bold">{info.unitLevel} {info.unitName}</p>
                  <p>Ngày: {new Date(info.inventoryDate).toLocaleDateString('vi-VN')}</p>
                </div>
              </header>
              <InventoryInput 
                assets={assets} 
                onUpdateAsset={handleUpdateAsset} 
                onAddAsset={handleAddAsset} 
              />
            </div>
          )}

          {view === 'dashboard' && (
            <Dashboard assets={assets} />
          )}

          {view === 'report' && (
            <ReportView assets={assets} info={info} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
