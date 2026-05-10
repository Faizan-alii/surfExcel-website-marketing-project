import { useStore } from '../store/useStore';
import { Download, File as FileIcon, X } from 'lucide-react';
import Papa from 'papaparse';

export const Header = () => {
  const { fileName, data, resetData } = useStore();

  const handleExport = () => {
    if (!data || data.length === 0) return;
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `export_${fileName || 'data.csv'}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="h-20 border border-[#0056b3]/50 bg-[#001738]/80 backdrop-blur-md relative z-40 flex items-center justify-between px-8 mx-6 mt-6 rounded-2xl shadow-xl">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-inner border-2 border-[#00aaff] p-1">
          <img src="/surf-excel-logo.jpg" alt="Surf Excel" className="h-full w-full object-contain mix-blend-multiply" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white leading-tight">Data Control</h2>
          <p className="text-xs text-blue-300 font-bold uppercase tracking-wider">Unilever Analytics</p>
        </div>
      </div>

      {fileName && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#002d72] px-4 py-2 rounded-full border border-blue-600/50 shadow-inner">
            <FileIcon className="w-4 h-4 text-[#00aaff]" />
            <span className="text-sm font-bold text-blue-100 max-w-[200px] truncate">{fileName}</span>
            <button 
              onClick={resetData}
              className="ml-2 p-1 hover:bg-[#f9423a] rounded-full transition-colors text-blue-300 hover:text-white"
              title="Clear data"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 bg-[#0056b3] hover:bg-[#00aaff] text-white px-5 py-2 rounded-xl transition-colors shadow-[0_0_20px_rgba(0,170,255,0.2)] font-black"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>
      )}
    </header>
  );
};
