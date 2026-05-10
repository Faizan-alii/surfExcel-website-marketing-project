import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import Papa from 'papaparse';
import { UploadCloud, FileType } from 'lucide-react';
import { useStore } from '../store/useStore';

export const DropzoneArea = () => {
  const setData = useStore((state) => state.setData);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      complete: (results) => {
        setData(results.data, file.name);
      },
      error: (error) => {
        console.error("Error parsing CSV:", error);
        alert("Failed to parse CSV. Please check the file format.");
      }
    });
  }, [setData]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.csv']
    },
    multiple: false
  });

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto mt-8">
      <div 
        {...getRootProps()} 
        className={`w-full p-16 border-2 border-dashed rounded-3xl backdrop-blur-xl transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center shadow-2xl
          ${isDragActive ? 'border-[#00aaff] bg-[#0056b3]/20' : 'border-[#0056b3]/50 hover:border-[#00aaff] hover:bg-[#002d72]/40 bg-[#001738]/60'}`}
      >
        <input {...getInputProps()} />
        <div className="w-24 h-24 bg-[#0056b3]/30 rounded-full flex items-center justify-center mb-6 border border-[#00aaff]/30 group-hover:scale-110 transition-transform">
          <UploadCloud className="w-12 h-12 text-[#00aaff]" />
        </div>
        <h2 className="text-3xl font-black text-white mb-4">Drop Survey Data Here</h2>
        <p className="text-blue-200 text-lg mb-6 max-w-lg font-medium">
          Upload CSV exports containing consumer feedback, product ratings, demographics, or usage frequency.
        </p>
        <div className="flex items-center gap-2 text-sm font-bold text-[#00aaff] bg-[#002d72] py-2 px-6 rounded-full border border-[#0056b3]">
          <FileType className="w-4 h-4" />
          <span>Supports .csv files up to 50MB</span>
        </div>
      </div>
    </div>
  );
};
