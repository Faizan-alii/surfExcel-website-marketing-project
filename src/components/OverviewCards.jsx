import { useStore } from '../store/useStore';
import { Users, Columns, AlertCircle } from 'lucide-react';

export const OverviewCards = () => {
  const { data, columns } = useStore();

  if (!data.length) return null;

  // Calculate missing data percentage
  let totalCells = data.length * columns.length;
  let missingCells = 0;
  
  data.forEach(row => {
    columns.forEach(col => {
      const val = row[col.name];
      if (val === null || val === undefined || val === '') {
        missingCells++;
      }
    });
  });

  const missingDataPercent = totalCells > 0 ? ((missingCells / totalCells) * 100).toFixed(1) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-[#001738]/80 backdrop-blur-md p-6 rounded-2xl flex items-center gap-6 border border-[#0056b3]/50 shadow-lg">
        <div className="w-14 h-14 bg-[#0056b3]/30 rounded-2xl flex items-center justify-center border border-[#00aaff]/30">
          <Users className="w-7 h-7 text-[#00aaff]" />
        </div>
        <div>
          <p className="text-sm text-blue-300 font-bold uppercase tracking-wider">Total Responses</p>
          <h3 className="text-3xl font-black text-white">{data.length}</h3>
        </div>
      </div>

      <div className="bg-[#001738]/80 backdrop-blur-md p-6 rounded-2xl flex items-center gap-6 border border-[#0056b3]/50 shadow-lg">
        <div className="w-14 h-14 bg-[#0056b3]/30 rounded-2xl flex items-center justify-center border border-[#00aaff]/30">
          <Columns className="w-7 h-7 text-[#38bdf8]" />
        </div>
        <div>
          <p className="text-sm text-blue-300 font-bold uppercase tracking-wider">Data Points</p>
          <h3 className="text-3xl font-black text-white">{columns.length}</h3>
        </div>
      </div>

      <div className="bg-[#001738]/80 backdrop-blur-md p-6 rounded-2xl flex items-center gap-6 border border-[#0056b3]/50 shadow-lg">
        <div className="w-14 h-14 bg-[#0056b3]/30 rounded-2xl flex items-center justify-center border border-[#00aaff]/30">
          <AlertCircle className="w-7 h-7 text-[#f9423a]" />
        </div>
        <div>
          <p className="text-sm text-blue-300 font-bold uppercase tracking-wider">Missing Data</p>
          <h3 className="text-3xl font-black text-white">{missingDataPercent}%</h3>
        </div>
      </div>
    </div>
  );
};
