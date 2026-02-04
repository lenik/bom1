import { useState } from "react";
import { Trash2, Plus, Save, X as CloseIcon } from "lucide-react";
import { MaterialSelectorDialog, Material } from "./material-selector-dialog";

interface BOMCard {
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

export function CardEntry() {
  const [cards, setCards] = useState<BOMCard[]>([
    {
      id: "1",
      code: "M002",
      name: "不锈钢棒",
      spec: "304",
      customerSpec: "支撑杆",
      color: generateRandomColor(),
      length: 3000,
      width: 50,
      height: 50,
      weight: 58.9,
      quantity: 8,
      unit: "根",
      price: 1200,
    },
    {
      id: "2",
      code: "M005",
      name: "铝合金型材",
      spec: "6063-T5",
      customerSpec: "框架型材",
      color: generateRandomColor(),
      length: 6000,
      width: 40,
      height: 40,
      weight: 8.5,
      quantity: 12,
      unit: "根",
      price: 320,
    },
    {
      id: "3",
      code: "M015",
      name: "铝型材",
      spec: "工业框架",
      customerSpec: "结构框架",
      color: generateRandomColor(),
      length: 4000,
      width: 45,
      height: 45,
      weight: 6.8,
      quantity: 20,
      unit: "根",
      price: 180,
    },
    {
      id: "4",
      code: "M018",
      name: "铝合金棒",
      spec: "7075-T6",
      customerSpec: "精密加工件",
      color: generateRandomColor(),
      length: 2000,
      width: 60,
      height: 60,
      weight: 19.4,
      quantity: 6,
      unit: "根",
      price: 920,
    },
  ]);
  const [editingCard, setEditingCard] = useState<BOMCard | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const createNewCard = (): BOMCard => ({
    id: Date.now().toString(),
    code: "",
    name: "",
    spec: "",
    customerSpec: "",
    color: "#808080",
    length: "",
    width: "",
    height: "",
    weight: "",
    quantity: 1,
    unit: "个",
    price: "",
  });

  const handleAdd = () => {
    setEditingCard(createNewCard());
  };

  const handleSave = () => {
    if (editingCard) {
      const existingIndex = cards.findIndex((c) => c.id === editingCard.id);
      if (existingIndex >= 0) {
        setCards((prev) =>
          prev.map((c) => (c.id === editingCard.id ? editingCard : c))
        );
      } else {
        setCards((prev) => [...prev, editingCard]);
      }
      setEditingCard(null);
    }
  };

  const handleCancel = () => {
    setEditingCard(null);
  };

  const handleEdit = (card: BOMCard) => {
    setEditingCard({ ...card });
  };

  const handleDelete = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSelectMaterial = () => {
    setDialogOpen(true);
  };

  const handleMaterialSelected = (material: Material) => {
    if (editingCard) {
      setEditingCard({
        ...editingCard,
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
      });
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl">产品BOM快速录入 - 卡片模式</h2>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow-md"
        >
          <Plus className="w-5 h-5" />
          新增
        </button>
      </div>

      {/* Editing Card */}
      {editingCard && (
        <div className="mb-6 bg-white border-2 border-blue-500 rounded-lg shadow-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">客户规格</label>
                <input
                  type="text"
                  value={editingCard.customerSpec}
                  onChange={(e) =>
                    setEditingCard({ ...editingCard, customerSpec: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="text-sm text-gray-600 mb-1 block">物料编码</label>
                  <div className="px-3 py-2 bg-gray-50 border rounded-lg">
                    {editingCard.code || "未选择"}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => {
                  if (cards.find((c) => c.id === editingCard.id)) {
                    handleDelete(editingCard.id);
                    setEditingCard(null);
                  } else {
                    handleCancel();
                  }
                }}
                className="px-3 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 flex items-center gap-1"
              >
                <Trash2 className="w-4 h-4" />
                删除
              </button>
              <button
                onClick={handleSelectMaterial}
                className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                选择...
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="text-sm text-gray-600 mb-1 block">名称</label>
            <input
              type="text"
              value={editingCard.name}
              onChange={(e) =>
                setEditingCard({ ...editingCard, name: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-6 mb-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">尺寸</label>
              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">长</label>
                  <input
                    type="number"
                    value={editingCard.length}
                    onChange={(e) =>
                      setEditingCard({ ...editingCard, length: e.target.value })
                    }
                    className="w-full px-2 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <span className="text-gray-400 mt-5">×</span>
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">宽</label>
                  <input
                    type="number"
                    value={editingCard.width}
                    onChange={(e) =>
                      setEditingCard({ ...editingCard, width: e.target.value })
                    }
                    className="w-full px-2 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <span className="text-gray-400 mt-5">×</span>
                <div className="flex-1">
                  <label className="text-xs text-gray-400 block mb-1">高</label>
                  <input
                    type="number"
                    value={editingCard.height}
                    onChange={(e) =>
                      setEditingCard({ ...editingCard, height: e.target.value })
                    }
                    className="w-full px-2 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <span className="text-xs text-gray-400 mt-5">mm</span>
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-2 block">重量</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={editingCard.weight}
                  onChange={(e) =>
                    setEditingCard({ ...editingCard, weight: e.target.value })
                  }
                  className="flex-1 px-3 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-xs text-gray-400">kg</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">颜色</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={editingCard.color}
                  onChange={(e) =>
                    setEditingCard({ ...editingCard, color: e.target.value })
                  }
                  className="w-12 h-10 cursor-pointer border rounded"
                />
                <span className="text-sm text-gray-600">{editingCard.color}</span>
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-500 mb-2 block">规格</label>
              <input
                type="text"
                value={editingCard.spec}
                onChange={(e) =>
                  setEditingCard({ ...editingCard, spec: e.target.value })
                }
                className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">数量</label>
              <input
                type="number"
                value={editingCard.quantity}
                onChange={(e) =>
                  setEditingCard({ ...editingCard, quantity: e.target.value })
                }
                className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">单位</label>
              <input
                type="text"
                value={editingCard.unit}
                onChange={(e) =>
                  setEditingCard({ ...editingCard, unit: e.target.value })
                }
                className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">参考价 (¥)</label>
              <input
                type="number"
                value={editingCard.price}
                onChange={(e) =>
                  setEditingCard({ ...editingCard, price: e.target.value })
                }
                className="w-full px-3 py-1.5 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <CloseIcon className="w-4 h-4" />
              取消
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              保存
            </button>
          </div>
        </div>
      )}

      {/* Saved Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.id}
            onClick={() => handleEdit(card)}
            className="bg-white border rounded-lg shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="text-xs text-gray-500 mb-1">客户规格</div>
                <div className="mb-2">{card.customerSpec || "未填写"}</div>
              </div>
              <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {card.code || "无编码"}
              </div>
            </div>

            <div className="mb-3">
              <div className="text-sm">{card.name || "未命名"}</div>
            </div>

            <div className="text-xs text-gray-600 space-y-1 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">尺寸:</span>
                <span>
                  {card.length || "?"} × {card.width || "?"} × {card.height || "?"} mm
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">重量:</span>
                <span>{card.weight || "?"} kg</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">颜色:</span>
                <div
                  className="w-4 h-4 border rounded"
                  style={{ backgroundColor: card.color }}
                ></div>
                <span className="text-xs">{card.color}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t">
              <div className="text-sm">
                <span className="text-gray-500">数量:</span> {card.quantity}{" "}
                {card.unit}
              </div>
              <div className="text-sm">
                <span className="text-gray-500">¥</span> {card.price || "0"}
              </div>
            </div>
          </div>
        ))}
      </div>

      <MaterialSelectorDialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSelect={handleMaterialSelected}
      />
    </div>
  );
}