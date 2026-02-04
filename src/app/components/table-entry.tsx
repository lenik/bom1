import { useState } from "react";
import { Trash2 } from "lucide-react";
import { MaterialSelectorDialog, Material } from "./material-selector-dialog";

interface BOMItem {
  id: string;
  code: string;
  name: string;
  spec: string;
  customerSpec: string;
  color: string;
  length: number | string;
  width: number | string;
  height: number | string;
  weight: number | string;
  quantity: number | string;
  unit: string;
  price: number | string;
}

// 生成低饱和中等亮度的随机颜色
const generateColor = (hue: number) => {
  const saturation = 30 + Math.random() * 10; // 30-40%
  const lightness = 60 + Math.random() * 10; // 60-70%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

// 将HSL转换为HEX
const hslToHex = (h: number, s: number, l: number) => {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (0 <= h && h < 60) { r = c; g = x; b = 0; }
  else if (60 <= h && h < 120) { r = x; g = c; b = 0; }
  else if (120 <= h && h < 180) { r = 0; g = c; b = x; }
  else if (180 <= h && h < 240) { r = 0; g = x; b = c; }
  else if (240 <= h && h < 300) { r = x; g = 0; b = c; }
  else if (300 <= h && h < 360) { r = c; g = 0; b = x; }
  const toHex = (n: number) => {
    const hex = Math.round((n + m) * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

const generateRandomColor = () => {
  const hue = Math.floor(Math.random() * 360);
  const saturation = 30 + Math.random() * 10;
  const lightness = 60 + Math.random() * 10;
  return hslToHex(hue, saturation, lightness);
};

export function TableEntry() {
  const [items, setItems] = useState<BOMItem[]>([
    {
      id: "1",
      code: "M001",
      name: "铝合金板",
      spec: "6061-T6",
      customerSpec: "外壳用铝板",
      color: generateRandomColor(),
      length: 1000,
      width: 500,
      height: 10,
      weight: 13.5,
      quantity: 5,
      unit: "片",
      price: 850,
    },
    {
      id: "2",
      code: "M003",
      name: "碳钢板",
      spec: "Q235",
      customerSpec: "底座钢板",
      color: generateRandomColor(),
      length: 2000,
      width: 1000,
      height: 8,
      weight: 125.6,
      quantity: 2,
      unit: "片",
      price: 680,
    },
    {
      id: "3",
      code: "M007",
      name: "铸铁件",
      spec: "HT250",
      customerSpec: "连接件",
      color: generateRandomColor(),
      length: 200,
      width: 150,
      height: 80,
      weight: 18.6,
      quantity: 10,
      unit: "个",
      price: 95,
    },
    {
      id: "4",
      code: "",
      name: "",
      spec: "",
      customerSpec: "",
      color: "",
      length: "",
      width: "",
      height: "",
      weight: "",
      quantity: "",
      unit: "",
      price: "",
    },
  ]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  const handleCellChange = (id: string, field: keyof BOMItem, value: string | number) => {
    setItems((prevItems) => {
      const newItems = prevItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      );

      // 如果是最后一行且有内容，自动添加新行
      const lastItem = newItems[newItems.length - 1];
      const hasContent = Object.entries(lastItem).some(
        ([key, val]) => key !== "id" && val !== ""
      );

      if (hasContent) {
        newItems.push({
          id: Date.now().toString(),
          code: "",
          name: "",
          spec: "",
          customerSpec: "",
          color: "",
          length: "",
          width: "",
          height: "",
          weight: "",
          quantity: "",
          unit: "",
          price: "",
        });
      }

      return newItems;
    });
  };

  const handleDelete = (id: string) => {
    setItems((prevItems) => {
      const filtered = prevItems.filter((item) => item.id !== id);
      // 确保至少有一个空行
      if (filtered.length === 0) {
        return [
          {
            id: Date.now().toString(),
            code: "",
            name: "",
            spec: "",
            customerSpec: "",
            color: "",
            length: "",
            width: "",
            height: "",
            weight: "",
            quantity: "",
            unit: "",
            price: "",
          },
        ];
      }
      return filtered;
    });
  };

  const handleSelectMaterial = (id: string) => {
    setSelectedRowId(id);
    setDialogOpen(true);
  };

  const handleMaterialSelected = (material: Material) => {
    if (selectedRowId) {
      setItems((prevItems) =>
        prevItems.map((item) =>
          item.id === selectedRowId
            ? {
                ...item,
                code: material.code,
                name: material.name,
                spec: material.spec,
                color: material.color,
                length: material.length,
                width: material.width,
                height: material.height,
                weight: material.weight,
                unit: material.unit,
                price: material.price,
              }
            : item
        )
      );
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4">产品BOM快速录入 - 表格模式</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left min-w-[100px]">物料编码</th>
              <th className="border p-2 text-left min-w-[120px]">名称</th>
              <th className="border p-2 text-left min-w-[100px]">规格</th>
              <th className="border p-2 text-left min-w-[120px]">客户规格</th>
              <th className="border p-2 text-left min-w-[100px]">颜色</th>
              <th className="border p-2 text-left min-w-[80px]">长(mm)</th>
              <th className="border p-2 text-left min-w-[80px]">宽(mm)</th>
              <th className="border p-2 text-left min-w-[80px]">高(mm)</th>
              <th className="border p-2 text-left min-w-[80px]">重量(kg)</th>
              <th className="border p-2 text-left min-w-[80px]">数量</th>
              <th className="border p-2 text-left min-w-[80px]">单位</th>
              <th className="border p-2 text-left min-w-[100px]">参考价(¥)</th>
              <th className="border p-2 text-center min-w-[140px]">操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.code}
                    onChange={(e) => handleCellChange(item.id, "code", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleCellChange(item.id, "name", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.spec}
                    onChange={(e) => handleCellChange(item.id, "spec", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.customerSpec}
                    onChange={(e) => handleCellChange(item.id, "customerSpec", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="color"
                    value={item.color || "#000000"}
                    onChange={(e) => handleCellChange(item.id, "color", e.target.value)}
                    className="w-full h-8 cursor-pointer"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.length}
                    onChange={(e) => handleCellChange(item.id, "length", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.width}
                    onChange={(e) => handleCellChange(item.id, "width", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.height}
                    onChange={(e) => handleCellChange(item.id, "height", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.weight}
                    onChange={(e) => handleCellChange(item.id, "weight", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleCellChange(item.id, "quantity", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="text"
                    value={item.unit}
                    onChange={(e) => handleCellChange(item.id, "unit", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) => handleCellChange(item.id, "price", e.target.value)}
                    className="w-full px-2 py-1 border-0 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </td>
                <td className="border p-1">
                  <div className="flex gap-1 justify-center">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-2 py-1 text-red-600 hover:bg-red-50 rounded border border-red-300 flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      删除
                    </button>
                    <button
                      onClick={() => handleSelectMaterial(item.id)}
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      选择...
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MaterialSelectorDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSelect={handleMaterialSelected}
      />
    </div>
  );
}