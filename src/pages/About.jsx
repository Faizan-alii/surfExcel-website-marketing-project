import { motion } from 'framer-motion';
import { Target, Eye, Leaf, Heart } from 'lucide-react';
import officeImg from '../assets/office.jpg';

export const About = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-[#002d72] mb-6"
          >
            About <span className="text-[#00aaff]">Surf Excel</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed"
          >
            A proud brand of Unilever Pakistan, Surf Excel has been an integral part of Pakistani households for decades. We believe that dirt is good, because it means children are experiencing life.
          </motion.p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl shadow-[0_10px_40px_rgba(0,45,114,0.08)] border border-blue-50 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#00aaff] opacity-10 rounded-bl-full group-hover:scale-110 transition-transform" />
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
              <Target className="w-8 h-8 text-[#0056b3]" />
            </div>
            <h3 className="text-3xl font-black text-[#002d72] mb-4">Our Mission</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              To deliver superior cleaning solutions that make life easier for families. We aim to take the stress out of laundry so parents can let their children be children, embracing experiences without the fear of stains.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#002d72] p-10 rounded-3xl shadow-[0_10px_40px_rgba(0,45,114,0.2)] border border-blue-800 relative overflow-hidden group text-white"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#0056b3] opacity-50 rounded-bl-full group-hover:scale-110 transition-transform" />
            <div className="w-16 h-16 bg-[#0056b3] rounded-2xl flex items-center justify-center mb-8 border border-[#00aaff]/30">
              <Eye className="w-8 h-8 text-[#00aaff]" />
            </div>
            <h3 className="text-3xl font-black text-white mb-4">Our Vision</h3>
            <p className="text-blue-100 font-medium leading-relaxed">
              To become the most trusted and innovative fabric care brand in Pakistan, continually pioneering sustainable and effective cleaning technologies that protect both fabrics and the environment.
            </p>
          </motion.div>
        </div>

        {/* History & Unilever Connection */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-black text-[#002d72] mb-6">A Legacy of Care</h2>
            <p className="text-lg text-slate-600 mb-6 font-medium leading-relaxed">
              As a flagship brand under <strong>Unilever Pakistan</strong>, Surf Excel has continually evolved to meet the changing needs of consumers. From the classic blue powder to advanced liquid detergents and smart wash formulas, our commitment to quality remains unwavering.
            </p>
            <p className="text-lg text-slate-600 font-medium leading-relaxed mb-8">
              "Daag Tou Achay Hain" (Dirt is Good) isn't just a tagline; it's our philosophy. We encourage experiential learning and outdoor play, assuring parents that we've got the tough stains covered.
            </p>
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-100 inline-flex">
              <Heart className="w-6 h-6 text-[#f9423a]" />
              <span className="font-bold text-[#002d72]">Trusted by millions of Pakistani mothers.</span>
            </div>
          </div>
          <div className="lg:w-1/2">
            <img 
              src={officeImg} 
              alt="Unilever Office / Corporate" 
              className="rounded-3xl shadow-2xl border-8 border-white"
            />
          </div>
        </div>

        {/* Sustainability */}
        <div className="bg-[#e0f2ff] rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-white opacity-50 rounded-full blur-[50px]" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#00aaff] opacity-20 rounded-full blur-[50px]" />
          
          <Leaf className="w-16 h-16 text-[#0056b3] mx-auto mb-6" />
          <h2 className="text-4xl font-black text-[#002d72] mb-6 relative z-10">Commitment to Sustainability</h2>
          <p className="text-xl text-[#0056b3] max-w-3xl mx-auto font-medium leading-relaxed relative z-10">
            As part of Unilever's Clean Future initiative, Surf Excel is dedicated to reducing our environmental footprint. We are formulating biodegradable ingredients, reducing plastic packaging, and engineering products that require less water—like our Quick Wash range.
          </p>
        </div>

      </div>
    </div>
  );
};
