import React, { useState } from 'react';
import { DataItem } from './types';
import { SAMPLE_DATASETS } from './data';
import { DataEditor } from './components/DataEditor';
import { DataAnalysis } from './components/DataAnalysis';
import { DataVisualization } from './components/DataVisualization';
import { BookOpen, Database, LayoutDashboard } from 'lucide-react';

export default function App() {
  const [currentDatasetId, setCurrentDatasetId] = useState<string>(SAMPLE_DATASETS[0].id);
  const [data, setData] = useState<DataItem[]>(SAMPLE_DATASETS[0].data);
  const [customTitle, setCustomTitle] = useState(SAMPLE_DATASETS[0].title);
  const [customDesc, setCustomDesc] = useState(SAMPLE_DATASETS[0].description);

  const handleDatasetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (id === 'custom') {
      setCurrentDatasetId('custom');
      setData([
        { id: '1', label: '항목 1', value: 10 },
        { id: '2', label: '항목 2', value: 20 },
      ]);
      setCustomTitle('✨ 나만의 데이터');
      setCustomDesc('직접 데이터를 입력하고 분석해보세요.');
      return;
    }

    const dataset = SAMPLE_DATASETS.find(d => d.id === id);
    if (dataset) {
      setCurrentDatasetId(dataset.id);
      setData(dataset.data);
      setCustomTitle(dataset.title);
      setCustomDesc(dataset.description);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center shrink-0 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <LayoutDashboard size={18} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">중학교 정보: 2. 데이터와 정보</h1>
              <p className="text-xs text-slate-500">실습</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center text-sm font-medium text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
              <BookOpen size={16} className="mr-1.5" />
              데이터 분석 및 시각화
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Dataset Selection & Editor */}
          <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
              <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-indigo-500 rounded-full"></span>
                실습할 데이터를 선택하세요
              </label>
              <select
                value={currentDatasetId}
                onChange={handleDatasetChange}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow text-slate-700 text-sm font-medium mb-4"
              >
                {SAMPLE_DATASETS.map(dataset => (
                  <option key={dataset.id} value={dataset.id}>
                    {dataset.title}
                  </option>
                ))}
                <option value="custom">✨ 직접 입력하기 (새 데이터)</option>
              </select>
              
              <div className="mt-4 pt-4 border-t border-slate-100">
                {currentDatasetId === 'custom' ? (
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full font-bold text-lg text-slate-800 bg-transparent border-none p-0 focus:ring-0 mb-1 placeholder-slate-400"
                    placeholder="데이터 제목 입력"
                  />
                ) : (
                  <h2 className="font-bold text-lg text-slate-800 mb-1">{customTitle}</h2>
                )}
                
                {currentDatasetId === 'custom' ? (
                  <textarea
                    value={customDesc}
                    onChange={(e) => setCustomDesc(e.target.value)}
                    className="w-full text-sm text-slate-500 bg-transparent border-none p-0 focus:ring-0 resize-none placeholder-slate-400"
                    placeholder="데이터에 대한 설명을 간단히 작성해보세요."
                    rows={2}
                  />
                ) : (
                  <p className="text-sm text-slate-500 leading-relaxed">{customDesc}</p>
                )}
              </div>
            </div>

            <DataEditor data={data} onChange={setData} />
          </div>

          {/* Analysis & Visualization */}
          <div className="w-full lg:w-2/3 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h3 className="font-bold text-slate-700 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-emerald-500 rounded-full"></span>
                데이터 분석 결과
              </h3>
              <DataAnalysis data={data} />
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h3 className="font-bold text-slate-700 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-orange-500 rounded-full"></span>
                데이터 시각화
              </h3>
              <DataVisualization data={data} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-8 bg-slate-900 text-white flex items-center px-4 justify-between shrink-0 mt-auto w-full">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[10px] font-medium">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 opacity-70"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> 데이터베이스 연결됨</span>
            <span className="opacity-70 hidden sm:inline">|</span>
            <span className="opacity-70 hidden sm:inline">실습 진도율: <span className="text-white">학습 중</span></span>
          </div>
          <div className="opacity-50 text-right">
            2022 REVISED CURRICULUM PREVIEW
          </div>
        </div>
      </footer>
    </div>
  );
}
