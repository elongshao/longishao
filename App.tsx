import React, { useState } from 'react';
import { mmogData } from './data';
import { ChapterSection } from './components/ChapterSection';
import { generateReportHTML } from './utils';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(mmogData[0].id);

  const activeChapter = mmogData.find(c => c.id === activeChapterId) || mmogData[0];

  const handleExportHTML = () => {
    const htmlContent = generateReportHTML();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MMOG_LE_V6_Audit_Report_${new Date().toISOString().split('T')[0]}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    const htmlContent = generateReportHTML();
    const printWindow = window.open('', 'mmog-print-window', 'width=1024,height=768');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      // Printing is triggered via script inside generateReportHTML
    } else {
      alert('Please allow popups to export PDF');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-1.5 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight hidden sm:block">MMOG/LE V6 Audit Tool</h1>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight sm:hidden">MMOG/LE V6</h1>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={handleExportHTML}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              title="Download as HTML file"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              <span className="hidden sm:inline">Export HTML</span>
              <span className="sm:hidden">HTML</span>
            </button>

            <button
              onClick={handleExportPDF}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-slate-800 hover:bg-slate-900 rounded-md transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
              title="Print to PDF"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.198-.54-1.139-1.205l.228-2.523m11.32 0H6.34m11.32 0a4.5 4.5 0 01-8.94 0m8.94 0c.34-.43.67-.866.99-1.311a6.001 6.001 0 00-4.92-8.738 6.002 6.002 0 00-4.92 8.738c.32.445.65.882.99 1.31m0 0h8.94m-8.94 0A4.5 4.5 0 015.304 9.093m8.94 0A4.5 4.5 0 0112 13.5" />
              </svg>
              <span className="hidden sm:inline">Export PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="space-y-1 sticky top-24">
              {mmogData.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`w-full text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeChapterId === chapter.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <span className="block text-xs opacity-80 uppercase tracking-wider mb-0.5">Chapter {chapter.id}</span>
                  <span className="block truncate">{chapter.titleEn}</span>
                </button>
              ))}
              
              <div className="pt-6 mt-6 border-t border-gray-200">
                <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-bold text-blue-800 mb-2">Audit Summary</h4>
                    <div className="space-y-2 text-xs text-blue-700">
                        <div className="flex justify-between">
                            <span>F3 (Critical):</span>
                            <span className="font-bold">High Risk</span>
                        </div>
                        <div className="flex justify-between">
                            <span>F2 (Major):</span>
                            <span className="font-bold">Significant</span>
                        </div>
                        <div className="flex justify-between">
                            <span>F1 (Minor):</span>
                            <span className="font-bold">Standard</span>
                        </div>
                    </div>
                </div>
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <ChapterSection chapter={activeChapter} />
            
            {/* Contact Info Footer from Original Doc */}
            <div className="mt-12 pt-8 border-t border-gray-200 text-center text-slate-400 text-sm">
                <p>Original Document Contact: 18616939009 (WeChat/Phone)</p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}