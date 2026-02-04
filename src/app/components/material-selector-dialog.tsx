import { useState } from "react";
import { X, Search } from "lucide-react";

export interface Material {
  code: string;
  name: string;
  spec: string;
  color: string;
  length: number;
  width: number;
  height: number;
  weight: number;
  unit: string;
  price: number;
}

// 机加工行业物料样例
export const SAMPLE_MATERIALS: Material[] = [
  { code: "M001", name: "铝合金板", spec: "6061-T6", color: "#C0C0C0", length: 1000, width: 500, height: 10, weight: 13.5, unit: "片", price: 850 },
  { code: "M002", name: "不锈钢棒", spec: "304", color: "#E8E8E8", length: 3000, width: 50, height: 50, weight: 58.9, unit: "根", price: 1200 },
  { code: "M003", name: "碳钢板", spec: "Q235", color: "#808080", length: 2000, width: 1000, height: 8, weight: 125.6, unit: "片", price: 680 },
  { code: "M004", name: "黄铜管", spec: "H62", color: "#DAA520", length: 2000, width: 30, height: 30, weight: 12.3, unit: "根", price: 420 },
  { code: "M005", name: "铝合金型材", spec: "6063-T5", color: "#B0B0B0", length: 6000, width: 40, height: 40, weight: 8.5, unit: "根", price: 320 },
  { code: "M006", name: "不锈钢管", spec: "316L", color: "#F0F0F0", length: 3000, width: 76, height: 76, weight: 35.2, unit: "根", price: 1580 },
  { code: "M007", name: "铸铁件", spec: "HT250", color: "#4A4A4A", length: 200, width: 150, height: 80, weight: 18.6, unit: "个", price: 95 },
  { code: "M008", name: "钛合金板", spec: "TC4", color: "#D3D3D3", length: 500, width: 300, height: 5, weight: 3.3, unit: "片", price: 2800 },
  { code: "M009", name: "铜板", spec: "T2", color: "#CD7F32", length: 1000, width: 500, height: 3, weight: 13.4, unit: "片", price: 680 },
  { code: "M010", name: "合金钢棒", spec: "40Cr", color: "#696969", length: 3000, width: 80, height: 80, weight: 118.4, unit: "根", price: 950 },
  { code: "M011", name: "铝板", spec: "5052-H32", color: "#BEBEBE", length: 1200, width: 600, height: 2, weight: 3.9, unit: "片", price: 280 },
  { code: "M012", name: "钢管", spec: "20#", color: "#5A5A5A", length: 6000, width: 89, height: 89, weight: 92.7, unit: "根", price: 720 },
  { code: "M013", name: "紫铜棒", spec: "T3", color: "#B87333", length: 1000, width: 25, height: 25, weight: 4.4, unit: "根", price: 380 },
  { code: "M014", name: "工具钢板", spec: "Cr12MoV", color: "#4F4F4F", length: 500, width: 250, height: 20, weight: 19.6, unit: "片", price: 1200 },
  { code: "M015", name: "铝型材", spec: "工业框架", color: "#A9A9A9", length: 4000, width: 45, height: 45, weight: 6.8, unit: "根", price: 180 },
  { code: "M016", name: "锌合金件", spec: "ZAMAK3", color: "#C1C1C1", length: 120, width: 80, height: 50, weight: 2.8, unit: "个", price: 45 },
  { code: "M017", name: "耐候钢板", spec: "Q355NH", color: "#8B4513", length: 2000, width: 1000, height: 6, weight: 94.2, unit: "片", price: 780 },
  { code: "M018", name: "铝合金棒", spec: "7075-T6", color: "#ADADAD", length: 2000, width: 60, height: 60, weight: 19.4, unit: "根", price: 920 },
  { code: "M019", name: "钢板", spec: "45#", color: "#707070", length: 1500, width: 800, height: 10, weight: 94.2, unit: "片", price: 580 },
  { code: "M020", name: "镁合金板", spec: "AZ31B", color: "#D8D8D8", length: 600, width: 400, height: 3, weight: 2.8, unit: "片", price: 1850 },
  { code: "M021", name: "不锈钢板", spec: "201", color: "#E5E5E5", length: 2000, width: 1000, height: 1.5, weight: 23.6, unit: "片", price: 520 },
  { code: "M022", name: "铸铜件", spec: "ZCuSn10P1", color: "#CD853F", length: 180, width: 120, height: 60, weight: 8.9, unit: "个", price: 280 },
  { code: "M023", name: "碳纤维板", spec: "3K平纹", color: "#1C1C1C", length: 500, width: 300, height: 2, weight: 0.48, unit: "片", price: 3200 },
  { code: "M024", name: "弹簧钢板", spec: "65Mn", color: "#5C5C5C", length: 1000, width: 500, height: 5, weight: 19.6, unit: "片", price: 680 },
  { code: "M025", name: "铝管", spec: "6061", color: "#BFBFBF", length: 3000, width: 50, height: 50, weight: 5.2, unit: "根", price: 290 },
  { code: "M026", name: "钼板", spec: "Mo-1", color: "#8A8A8A", length: 300, width: 200, height: 3, weight: 5.8, unit: "片", price: 4200 },
  { code: "M027", name: "铝铸件", spec: "ADC12", color: "#B8B8B8", length: 250, width: 180, height: 100, weight: 3.2, unit: "个", price: 120 },
  { code: "M028", name: "轴承钢棒", spec: "GCr15", color: "#606060", length: 2000, width: 40, height: 40, weight: 24.8, unit: "根", price: 850 },
  { code: "M029", name: "钨钢板", spec: "YG8", color: "#3C3C3C", length: 200, width: 150, height: 10, weight: 4.5, unit: "片", price: 2600 },
  { code: "M030", name: "铝蜂窝板", spec: "3003", color: "#CACACA", length: 2440, width: 1220, height: 15, weight: 8.5, unit: "片", price: 680 },
];

interface MaterialSelectorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (material: Material) => void;
}

export function MaterialSelectorDialog({ isOpen, onClose, onSelect }: MaterialSelectorDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const filteredMaterials = SAMPLE_MATERIALS.filter(
    (material) =>
      material.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      material.spec.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl">选择物料</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索物料编码、名称、规格..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>
        </div>

        {/* Materials Table */}
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-gray-50">
              <tr>
                <th className="text-left p-2 border-b">编码</th>
                <th className="text-left p-2 border-b">名称</th>
                <th className="text-left p-2 border-b">规格</th>
                <th className="text-left p-2 border-b">尺寸(长×宽×高)</th>
                <th className="text-left p-2 border-b">重量</th>
                <th className="text-left p-2 border-b">单位</th>
                <th className="text-left p-2 border-b">参考价</th>
                <th className="text-left p-2 border-b">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredMaterials.map((material) => (
                <tr key={material.code} className="hover:bg-gray-50">
                  <td className="p-2 border-b">{material.code}</td>
                  <td className="p-2 border-b">{material.name}</td>
                  <td className="p-2 border-b">{material.spec}</td>
                  <td className="p-2 border-b text-sm">
                    {material.length}×{material.width}×{material.height}mm
                  </td>
                  <td className="p-2 border-b">{material.weight}kg</td>
                  <td className="p-2 border-b">{material.unit}</td>
                  <td className="p-2 border-b">¥{material.price}</td>
                  <td className="p-2 border-b">
                    <button
                      onClick={() => {
                        onSelect(material);
                        onClose();
                      }}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      选择
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
