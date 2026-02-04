import { useState } from "react";
import { TableEntry } from "./components/table-entry";
import { CardEntry } from "./components/card-entry";

export default function App() {
  const [activeTab, setActiveTab] = useState<"table" | "card">("table");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl text-gray-800">产品BOM录入系统</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("table")}
              className={`px-6 py-3 transition-colors ${
                activeTab === "table"
                  ? "bg-blue-500 text-white border-b-2 border-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              产品BOM快速录入1 - 表格模式
            </button>
            <button
              onClick={() => setActiveTab("card")}
              className={`px-6 py-3 transition-colors ${
                activeTab === "card"
                  ? "bg-blue-500 text-white border-b-2 border-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              产品BOM快速录入2 - 卡片模式
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto">
        {activeTab === "table" ? <TableEntry /> : <CardEntry />}
      </div>
    </div>
  );
}
