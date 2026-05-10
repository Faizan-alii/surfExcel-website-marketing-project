import { motion } from 'framer-motion';
import { DropzoneArea } from '../components/DropzoneArea';
import { OverviewCards } from '../components/OverviewCards';
import { SmartCharts } from '../components/SmartCharts';
import { DataTable } from '../components/DataTable';
import { Header } from '../components/Header';
import { useStore } from '../store/useStore';
import { LayoutDashboard, Sparkles } from 'lucide-react';

export const Dashboard = () => {
  const { data } = useStore();

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#051024] text-slate-50 relative overflow-hidden">
      {/* Decorative Dashboard BG */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-[#00aaff] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#0056b3] rounded-full blur-[150px]" />
      </div>

      <Header />
      
      <main className="p-8 container mx-auto relative z-10">
        {!data || data.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <div className="w-24 h-24 bg-[#002d72] rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(0,170,255,0.3)] mb-8 border border-[#0056b3]">
              <Sparkles className="w-12 h-12 text-[#00aaff]" />
            </div>
            <h2 className="text-4xl font-black text-white mb-4 text-center">Surf Excel Consumer Analytics</h2>
            <p className="text-xl text-blue-200 mb-12 text-center max-w-2xl font-medium">
              Upload your Surf Excel consumer survey CSV data to unlock deep insights, demographic analysis, and interactive visualizations.
            </p>
            <DropzoneArea />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            <div>
              <div className="flex items-center gap-4 mb-8 mt-4">
                <div className="w-12 h-12 bg-[#0056b3] rounded-xl flex items-center justify-center text-white shadow-lg border border-[#00aaff]/30">
                  <LayoutDashboard className="w-6 h-6" />
                </div>
                <h2 className="text-4xl font-black text-white">Survey Analytics</h2>
              </div>
              <OverviewCards />
            </div>

            <div className="grid grid-cols-1 gap-12">
              <div className="space-y-6">
                <h3 className="text-2xl font-black text-blue-200">Visual Insights</h3>
                <SmartCharts />
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-black text-blue-200">Detailed Dataset</h3>
                <DataTable />
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
