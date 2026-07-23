import React from 'react';
import { DataItem } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface DataEditorProps {
  data: DataItem[];
  onChange: (newData: DataItem[]) => void;
}

export function DataEditor({ data, onChange }: DataEditorProps) {
  const handleLabelChange = (id: string, newLabel: string) => {
    onChange(data.map(item => item.id === id ? { ...item, label: newLabel } : item));
  };

  const handleValueChange = (id: string, newValue: string) => {
    const parsed = parseFloat(newValue);
    onChange(data.map(item => item.id === id ? { ...item, value: isNaN(parsed) ? 0 : parsed } : item));
  };

  const addRow = () => {
    const newId = Math.random().toString(36).substring(2, 11);
    onChange([...data, { id: newId, label: '새 항목', value: 0 }]);
  };

  const removeRow = (id: string) => {
    onChange(data.filter(item => item.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-700 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-indigo-500 rounded-full"></span>
          데이터 입력 및 수정
        </h3>
        <button 
          onClick={addRow}
          className="text-[11px] text-indigo-600 font-semibold flex items-center hover:text-indigo-700 transition-colors"
        >
          + 행 추가
        </button>
      </div>
      <div className="p-0 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 sticky top-0">
            <tr>
              <th className="px-4 py-3 font-semibold border-b">항목 (Label)</th>
              <th className="px-4 py-3 font-semibold border-b">값 (Value)</th>
              <th className="px-4 py-3 font-semibold border-b text-center w-16">삭제</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-2">
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => handleLabelChange(item.id, e.target.value)}
                    className="w-full px-2 py-1.5 bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm transition-colors"
                    placeholder="항목 이름"
                  />
                </td>
                <td className="px-4 py-2">
                  <input
                    type="number"
                    value={item.value === 0 && item.value.toString() === '0' ? '' : item.value}
                    onChange={(e) => handleValueChange(item.id, e.target.value)}
                    className="w-full px-2 py-1.5 bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm font-mono transition-colors"
                    placeholder="숫자"
                  />
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => removeRow(item.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors inline-flex justify-center items-center"
                    title="삭제"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-slate-400 text-sm">
                  데이터가 없습니다. 위 '+ 행 추가' 버튼을 눌러주세요.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
