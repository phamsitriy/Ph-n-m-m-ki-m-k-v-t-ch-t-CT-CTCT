
export enum AssetGroup {
  LISTEN = "I. Thiết bị nghe",
  SEE = "II. Thiết bị nhìn",
  MUSIC = "III. Nhạc cụ",
  POLITICAL = "IV. Vật tư CTĐ, CTCT",
  OTHER = "V. Vật tư khác"
}

export interface InventoryInfo {
  unitName: string;
  unitLevel: string;
  inventoryDate: string;
  staffName: string;
  position: string;
}

export interface AssetQuality {
  l1: number;
  l2: number;
  l3: number;
  l4: number;
  l5: number;
}

export interface AssetItem {
  id: string;
  name: string;
  group: AssetGroup;
  prevQuantity: number;
  currentQuantity: number;
  issueYears: string;
  source: 'superior' | 'self' | 'gift' | '';
  quality: AssetQuality;
  notes: string;
}

export type ViewState = 'setup' | 'input' | 'dashboard' | 'report';
