import React from 'react';
import { Chapter } from '../types';
import { Badge } from './Badge';

interface ChapterSectionProps {
  chapter: Chapter;
}

export const ChapterSection: React.FC<ChapterSectionProps> = ({ chapter }) => {
  return (
    <div className="space-y-8">
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Chapter {chapter.id}: {chapter.titleEn}
        </h2>
        <h3 className="text-xl text-slate-600 mt-1">{chapter.titleCn}</h3>
      </div>

      {chapter.subChapters.map((sub) => (
        <div key={sub.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-slate-50 px-6 py-4 border-b border-gray-200">
            <div className="flex items-baseline gap-3">
                <span className="text-lg font-bold text-blue-600">{sub.id}</span>
                <div>
                    <h4 className="text-lg font-semibold text-slate-800">{sub.titleEn}</h4>
                    <p className="text-slate-600">{sub.titleCn}</p>
                </div>
            </div>
          </div>
          
          <div className="px-6 py-4 space-y-4 bg-blue-50/30 border-b border-gray-100">
             <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Requirement / 要求</span>
                <p className="text-sm text-slate-700 mt-1">{sub.requirementEn}</p>
                <p className="text-sm text-slate-600 mt-1">{sub.requirementCn}</p>
             </div>
             <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Importance / 重要性</span>
                <p className="text-sm text-slate-700 mt-1">{sub.importanceEn}</p>
                <p className="text-sm text-slate-600 mt-1">{sub.importanceCn}</p>
             </div>
          </div>

          <div className="divide-y divide-gray-100">
            {sub.criteria.map((criterion) => (
              <div key={criterion.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-24 flex-shrink-0 flex flex-col gap-2 items-start">
                    <span className="text-sm font-mono text-slate-500">{criterion.id}</span>
                    <Badge weight={criterion.weight} />
                  </div>
                  
                  <div className="flex-grow space-y-3">
                    <div className="space-y-1">
                        <p className="text-slate-800 font-medium leading-relaxed">{criterion.textEn}</p>
                        <p className="text-slate-600 text-sm leading-relaxed">{criterion.textCn}</p>
                    </div>
                    
                    <div className="bg-rose-50 rounded-md p-3 border border-rose-100 mt-3">
                        <div className="flex items-start gap-2">
                            <div className="mt-0.5 text-rose-500">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <span className="text-xs font-bold text-rose-700 uppercase block mb-1">Evidence / 审核证据</span>
                                <p className="text-sm text-rose-800">{criterion.evidence}</p>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};