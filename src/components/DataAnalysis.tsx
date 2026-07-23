import React from 'react';
import { DataItem } from '../types';
import { Calculator, TrendingUp, TrendingDown, Sigma } from 'lucide-react';

interface DataAnalysisProps {
  data: DataItem[];
}

export function DataAnalysis({ data }: DataAnalysisProps) {
  const validData = data.filter(d => !isNaN(d.value));
  
  if (validData.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 text-center text-slate-500">
        분석할 데이터가 없습니다. 값을 입력해주세요.
      </div>
    );
  }

  const values = validData.map(d => d.value);
  const sum = values.reduce((a, b) => a + b, 0);
  const avg = sum / values.length;
  const max = Math.max(...values);
  const min = Math.min(...values);

  const StatCard = ({ icon, title, value, color }: { icon: React.ReactNode, title: string, value: number, color: string }) => (
    <div className={`p-4 rounded-xl border ${color} bg-white flex flex-col justify-center`}>
      <div className="flex items-center space-x-2 mb-2">
        <div className={`p-1.5 rounded-md bg-opacity-10 ${color.replace('border-', 'bg-').replace('text-', 'bg-')} ${color.split(' ')[1]}`}>
          {icon}
        </div>
        <div className="text-xs font-medium text-slate-500">{title}</div>
      </div>
      <div className="text-2xl font-bold text-slate-800 tracking-tight mt-1">
        {Number.isInteger(value) ? value : value.toFixed(2)}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5"><Sigma size={14} /> 합계</p>
        <p className="text-2xl font-bold text-slate-800">{Number.isInteger(sum) ? sum : sum.toFixed(2)}</p>
      </div>
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5"><Calculator size={14} /> 평균</p>
        <p className="text-2xl font-bold text-slate-800">{Number.isInteger(avg) ? avg : avg.toFixed(2)}</p>
      </div>
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5"><TrendingUp size={14} /> 최댓값</p>
        <p className="text-2xl font-bold text-slate-800">{Number.isInteger(max) ? max : max.toFixed(2)}</p>
      </div>
      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
        <p className="text-xs text-slate-500 mb-1 flex items-center gap-1.5"><TrendingDown size={14} /> 최솟값</p>
        <p className="text-2xl font-bold text-slate-800">{Number.isInteger(min) ? min : min.toFixed(2)}</p>
      </div>
    </div>
  );
}
