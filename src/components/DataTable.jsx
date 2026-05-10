import { useState } from 'react';
import { useStore } from '../store/useStore';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

export const DataTable = () => {
  const { data, columns } = useStore();
  const [page, setPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const rowsPerPage = 10;

  if (!data.length) return null;

  // Filter data based on search term (simple global search)
  const filteredData = data.filter(row => 
    Object.values(row).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const currentData = filteredData.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <div className="bg-[#001738]/80 backdrop-blur-md rounded-3xl overflow-hidden mt-8 flex flex-col border border-[#0056b3]/50 shadow-xl">
      <div className="p-8 border-b border-[#002d72] flex flex-col sm:flex-row justify-between items-center gap-4">
        <h3 className="text-2xl font-black text-white">Raw Survey Data</h3>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00aaff]" />
          <input 
            type="text" 
            placeholder="Search data..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
            className="pl-12 pr-4 py-3 bg-[#002d72] border border-[#0056b3] rounded-xl text-sm focus:outline-none focus:border-[#00aaff] focus:ring-1 focus:ring-[#00aaff] text-white w-full sm:w-80 placeholder:text-blue-300 font-medium"
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#002d72]/50 border-b border-[#002d72]">
              {columns.map((col, i) => (
                <th key={i} className="p-5 text-sm font-black text-blue-100 whitespace-nowrap uppercase tracking-wider">
                  {col.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-[#002d72]/50 hover:bg-[#002d72]/30 transition-colors">
                {columns.map((col, colIndex) => {
                  const val = row[col.name];
                  const displayVal = (val === null || val === undefined || val === '') ? <span className="text-blue-500/50 italic font-bold">Unrecorded</span> : String(val);
                  return (
                    <td key={colIndex} className="p-5 text-sm text-blue-50 whitespace-nowrap max-w-[200px] truncate font-medium">
                      {displayVal}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 border-t border-[#002d72] flex justify-between items-center bg-[#001738]">
        <p className="text-sm text-blue-300 font-bold">
          Showing <span className="text-white">{page * rowsPerPage + 1}</span> to <span className="text-white">{Math.min((page + 1) * rowsPerPage, filteredData.length)}</span> of <span className="text-white">{filteredData.length}</span> entries
        </p>
        <div className="flex gap-2">
          <button 
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-2 rounded-xl bg-[#002d72] hover:bg-[#0056b3] disabled:opacity-50 transition-colors border border-[#0056b3]/50"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1 || totalPages === 0}
            className="p-2 rounded-xl bg-[#002d72] hover:bg-[#0056b3] disabled:opacity-50 transition-colors border border-[#0056b3]/50"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};
