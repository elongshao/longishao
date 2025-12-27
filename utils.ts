import { mmogData } from './data';

export const generateReportHTML = () => {
  const date = new Date().toLocaleDateString();
  
  // Helper to render weight badge inline styles for email/standalone html compatibility
  const renderWeight = (w: string) => {
    const colors: Record<string, string> = {
      'F3': 'color: #b91c1c; background-color: #fee2e2; border: 1px solid #fecaca;',
      'F2': 'color: #c2410c; background-color: #ffedd5; border: 1px solid #fed7aa;',
      'F1': 'color: #1d4ed8; background-color: #dbeafe; border: 1px solid #bfdbfe;'
    };
    const style = colors[w] || '';
    return `<span style="display: inline-block; padding: 2px 8px; border-radius: 9999px; font-size: 12px; font-weight: 600; ${style}">${w}</span>`;
  };

  const content = mmogData.map(chapter => `
    <div class="chapter-section break-before">
      <div class="border-b-2 border-gray-800 pb-4 mb-8 mt-8 first:mt-0">
        <h2 class="text-3xl font-bold text-gray-900">Chapter ${chapter.id}: ${chapter.titleEn}</h2>
        <h3 class="text-xl text-gray-600 mt-2 font-medium">${chapter.titleCn}</h3>
      </div>

      ${chapter.subChapters.map(sub => `
        <div class="subchapter mb-8 break-inside-avoid">
          <div class="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-4">
            <div class="flex items-baseline gap-3 mb-4">
              <span class="text-xl font-bold text-blue-700">${sub.id}</span>
              <div>
                <h4 class="text-lg font-bold text-gray-900">${sub.titleEn}</h4>
                <p class="text-gray-600">${sub.titleCn}</p>
              </div>
            </div>
            
            <div class="grid grid-cols-1 gap-4 text-sm">
              <div class="bg-blue-50 p-4 rounded border border-blue-100">
                <span class="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-1">Requirement / 要求</span>
                <p class="text-gray-800 mb-1">${sub.requirementEn}</p>
                <p class="text-gray-600">${sub.requirementCn}</p>
              </div>
              <div class="bg-emerald-50 p-4 rounded border border-emerald-100">
                <span class="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-1">Importance / 重要性</span>
                <p class="text-gray-800 mb-1">${sub.importanceEn}</p>
                <p class="text-gray-600">${sub.importanceCn}</p>
              </div>
            </div>
          </div>

          <div class="space-y-4 ml-4 pl-4 border-l-2 border-gray-100">
            ${sub.criteria.map(crit => `
              <div class="criterion bg-white p-5 rounded-lg border border-gray-200 shadow-sm break-inside-avoid">
                <div class="flex flex-col sm:flex-row gap-4">
                  <div class="w-24 flex-shrink-0">
                    <div class="text-sm font-mono font-bold text-gray-500 mb-2">${crit.id}</div>
                    ${renderWeight(crit.weight)}
                  </div>
                  <div class="flex-grow">
                    <p class="text-gray-900 font-medium mb-2 leading-relaxed">${crit.textEn}</p>
                    <p class="text-gray-600 text-sm mb-4 leading-relaxed">${crit.textCn}</p>
                    
                    <div class="bg-rose-50 p-3 rounded border border-rose-100">
                      <span class="text-xs font-bold text-rose-700 uppercase block mb-1">🔴 Audit Evidence / 审核证据</span>
                      <p class="text-sm text-rose-900">${crit.evidence}</p>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>MMOG/LE V6 Audit Report</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        body { font-family: 'Inter', sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        @media print {
          @page { margin: 15mm; size: A4; }
          .no-print { display: none; }
          .break-before { page-break-before: always; }
          .break-inside-avoid { page-break-inside: avoid; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body class="bg-white text-slate-800 p-12 max-w-5xl mx-auto print:max-w-none">
      <div class="text-center mb-16 border-b-2 border-gray-100 pb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-xl mb-6 shadow-lg print:shadow-none">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-8 h-8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <h1 class="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">MMOG/LE V6 Audit Report</h1>
        <p class="text-xl text-gray-500 font-light">Global Materials Management Operations Guideline / Logistics Evaluation</p>
        <p class="text-sm text-gray-400 mt-6 font-mono">Generated on ${date}</p>
      </div>

      ${content}

      <div class="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-400 break-inside-avoid">
        <p class="font-medium">MMOG/LE V6 Audit Tool</p>
        <p>Original Document Contact: 18616939009 (WeChat/Phone)</p>
      </div>
      
      <script>
        // Automatically open print dialog if opened as a popup for PDF export
        if (window.name === 'mmog-print-window') {
            setTimeout(() => {
                window.print();
            }, 1000); // wait for tailwind
        }
      </script>
    </body>
    </html>
  `;
};
