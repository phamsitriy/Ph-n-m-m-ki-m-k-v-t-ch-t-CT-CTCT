
import React from 'react';
import { AssetItem, InventoryInfo, AssetGroup } from '../types';

interface ReportViewProps {
  assets: AssetItem[];
  info: InventoryInfo;
}

const ReportView: React.FC<ReportViewProps> = ({ assets, info }) => {
  const handlePrint = () => {
    window.print();
  };

  const currentYear = new Date().getFullYear();
  const day = new Date().getDate();
  const month = new Date().getMonth() + 1;

  const totalCurrent = assets.reduce((s, a) => s + a.currentQuantity, 0);
  const totalL1L2 = assets.reduce((s, a) => s + a.quality.l1 + a.quality.l2, 0);
  const ratioOk = totalCurrent > 0 ? (totalL1L2 / totalCurrent * 100).toFixed(1) : 0;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center no-print">
        <h1 className="text-2xl font-bold">Báo cáo kiểm kê</h1>
        <div className="flex gap-3">
          <button className="bg-gray-200 px-4 py-2 rounded font-medium hover:bg-gray-300 transition flex items-center gap-2">
            <i className="fa-solid fa-file-excel text-green-700"></i> Excel
          </button>
          <button className="bg-gray-200 px-4 py-2 rounded font-medium hover:bg-gray-300 transition flex items-center gap-2">
            <i className="fa-solid fa-file-pdf text-red-700"></i> PDF
          </button>
          <button 
            onClick={handlePrint}
            className="bg-red-700 text-white px-6 py-2 rounded font-bold hover:bg-red-800 transition flex items-center gap-2"
          >
            <i className="fa-solid fa-print"></i> IN BÁO CÁO
          </button>
        </div>
      </div>

      <div className="bg-white p-12 shadow-2xl max-w-[210mm] mx-auto min-h-[297mm] print:shadow-none print:p-0">
        <div className="grid grid-cols-2 gap-4 text-center mb-8">
          <div>
            <p className="uppercase text-sm font-bold">ĐƠN VỊ: {info.unitName}</p>
            <p className="text-xs uppercase border-t border-black inline-block mt-1 pt-1">Số: ... /BC-KKE</p>
          </div>
          <div>
            <p className="font-bold text-sm uppercase">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
            <p className="font-bold text-sm">Độc lập - Tự do - Hạnh phúc</p>
            <p className="italic text-xs mt-2">Ngày {day} tháng {month} năm {currentYear}</p>
          </div>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-xl font-bold uppercase">BÁO CÁO TỔNG HỢP KIỂM KÊ</h2>
          <h3 className="text-lg font-bold uppercase mt-1">Vật chất Công tác Đảng, công tác Chính trị</h3>
          <p className="italic text-sm mt-2">Thời điểm kiểm kê: {new Date(info.inventoryDate).toLocaleDateString('vi-VN')}</p>
        </div>

        <div className="space-y-6 text-sm">
          <section>
            <h4 className="font-bold mb-2">I. THÔNG TIN CHUNG</h4>
            <p>- Cấp đơn vị: {info.unitLevel}</p>
            <p>- Người lập báo cáo: {info.staffName}</p>
            <p>- Chức vụ: {info.position}</p>
          </section>

          <section>
            <h4 className="font-bold mb-2">II. BẢNG TỔNG HỢP CHI TIẾT</h4>
            <table className="w-full border-collapse border border-black text-[11px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-black p-1 text-center w-8">TT</th>
                  <th className="border border-black p-1 text-center">Tên vật tư</th>
                  <th className="border border-black p-1 text-center w-12">ĐVT</th>
                  <th className="border border-black p-1 text-center w-12">Số lượng</th>
                  <th className="border border-black p-1 text-center" colSpan={5}>Chất lượng (L1-L5)</th>
                  <th className="border border-black p-1 text-center">Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(AssetGroup).map((group, gIdx) => (
                  <React.Fragment key={group}>
                    <tr className="bg-gray-50 font-bold italic">
                      <td colSpan={10} className="border border-black p-1">{group}</td>
                    </tr>
                    {assets.filter(a => a.group === group).map((asset, aIdx) => (
                      <tr key={asset.id}>
                        <td className="border border-black p-1 text-center">{aIdx + 1}</td>
                        <td className="border border-black p-1">{asset.name}</td>
                        <td className="border border-black p-1 text-center">Bộ</td>
                        <td className="border border-black p-1 text-center font-bold">{asset.currentQuantity}</td>
                        <td className="border border-black p-1 text-center">{asset.quality.l1 || '-'}</td>
                        <td className="border border-black p-1 text-center">{asset.quality.l2 || '-'}</td>
                        <td className="border border-black p-1 text-center">{asset.quality.l3 || '-'}</td>
                        <td className="border border-black p-1 text-center">{asset.quality.l4 || '-'}</td>
                        <td className="border border-black p-1 text-center">{asset.quality.l5 || '-'}</td>
                        <td className="border border-black p-1 text-[10px]">{asset.notes}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h4 className="font-bold mb-2">III. ĐÁNH GIÁ THỰC TRẠNG</h4>
            <div className="space-y-2 italic">
              <p>1. Ưu điểm: Đơn vị duy trì và quản lý tốt hệ thống trang bị {assets.length} hạng mục vật chất. Tỷ lệ trang bị tốt (Cấp 1-2) đạt {ratioOk}%.</p>
              <p>2. Tồn tại: Có {assets.filter(a => a.quality.l3 + a.quality.l4 + a.quality.l5 > 0).length} loại vật tư có dấu hiệu xuống cấp hoặc hư hỏng.</p>
              <p>3. Đề xuất: Đề nghị cấp trên xem xét bổ sung các trang bị còn thiếu và cấp kinh phí bảo trì cho các thiết bị nhìn (Tivi, Máy chiếu) đang sử dụng lâu năm.</p>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-4 mt-12 text-center pb-20">
            <div>
              <p className="font-bold uppercase">NGƯỜI LẬP BÁO CÁO</p>
              <p className="italic text-xs">(Ký, ghi rõ họ tên)</p>
              <div className="h-24"></div>
              <p className="font-bold uppercase">{info.staffName}</p>
            </div>
            <div>
              <p className="font-bold uppercase">CHỈ HUY ĐƠN VỊ DUYỆT</p>
              <p className="italic text-xs">(Ký tên, đóng dấu)</p>
              <div className="h-24"></div>
              <p className="font-bold">.........................................</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportView;
