import { create } from 'zustand';
import { determineColumnType, analyzeData } from '../utils/analytics';

export const useStore = create((set) => ({
  data: [],
  columns: [],
  fileName: '',
  analytics: {},
  
  setData: (parsedData, fileName) => {
    if (!parsedData || parsedData.length === 0) return;
    
    // Extract column headers
    const rawColumns = Object.keys(parsedData[0]);
    
    // Determine types
    const columns = rawColumns.map(name => {
      const values = parsedData.map(row => row[name]);
      return {
        name,
        type: determineColumnType(values)
      };
    });

    const analytics = analyzeData(parsedData, columns);

    set({
      data: parsedData,
      columns,
      fileName,
      analytics
    });
  },

  resetData: () => set({ data: [], columns: [], fileName: '', analytics: {} })
}));
