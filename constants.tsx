
import { AssetGroup, AssetItem } from './types';

export const INITIAL_ASSETS: Partial<AssetItem>[] = [
  { name: "Loa nén", group: AssetGroup.LISTEN },
  { name: "Máy tăng âm", group: AssetGroup.LISTEN },
  { name: "Micro không dây", group: AssetGroup.LISTEN },
  { name: "Tivi 55 inch", group: AssetGroup.SEE },
  { name: "Máy chiếu", group: AssetGroup.SEE },
  { name: "Màn chiếu chân", group: AssetGroup.SEE },
  { name: "Đàn Guitar", group: AssetGroup.MUSIC },
  { name: "Đàn Organ", group: AssetGroup.MUSIC },
  { name: "Bộ gõ", group: AssetGroup.MUSIC },
  { name: "Bảng tin thi đua", group: AssetGroup.POLITICAL },
  { name: "Tủ sách pháp luật", group: AssetGroup.POLITICAL },
  { name: "Cờ Tổ quốc", group: AssetGroup.POLITICAL },
];

export const APP_TITLE = "PHẦN MỀM KIỂM KÊ SỐ VẬT CHẤT CÔNG TÁC ĐẢNG, CÔNG TÁC CHÍNH TRỊ";
export const APP_SLOGAN = "Quản lý tập trung – Kiểm kê chính xác – Báo cáo kịp thời";
