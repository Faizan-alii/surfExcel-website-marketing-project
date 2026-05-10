import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-[#002d72] mb-6"
          >
            Get in <span className="text-[#00aaff]">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto font-medium"
          >
            Have a question about our products or want to share your Surf Excel story? We're here to listen.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[#002d72] text-white p-8 rounded-3xl shadow-xl border border-blue-800"
            >
              <h3 className="text-2xl font-black mb-8 border-b border-blue-800 pb-4">Corporate Office</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#00aaff]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-100 mb-1">Unilever Pakistan Limited</h4>
                    <p className="text-sm font-medium text-blue-200">Avari Plaza, Fatima Jinnah Road,<br/>Karachi, 75530, Pakistan</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#00aaff]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-100 mb-1">Customer Care</h4>
                    <p className="text-sm font-medium text-blue-200">Toll Free: 0800-13000</p>
                    <p className="text-sm font-medium text-blue-200">+92 21 35660062</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#00aaff]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-100 mb-1">Email Us</h4>
                    <p className="text-sm font-medium text-blue-200">Raabta.upl@unilever.com</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="h-64 bg-slate-200 rounded-3xl overflow-hidden shadow-inner relative"
            >
              {/* Note: This is a placeholder for an iframe map */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map Location" className="w-full h-full object-cover opacity-50 grayscale" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white px-4 py-2 rounded-full shadow-lg font-bold text-[#002d72] text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> View on Google Maps
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:w-2/3 bg-white p-10 md:p-12 rounded-3xl shadow-[0_10px_40px_rgba(0,45,114,0.08)] border border-blue-50"
          >
            <h3 className="text-3xl font-black text-[#002d72] mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">First Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800" placeholder="Doe" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800" placeholder="+92 300 0000000" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Subject</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800 appearance-none">
                  <option>Product Inquiry</option>
                  <option>Feedback & Suggestions</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea rows="5" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#00aaff] focus:ring-2 focus:ring-[#00aaff]/20 transition-all text-slate-800 resize-none" placeholder="How can we help you today?"></textarea>
              </div>

              <button type="button" className="w-full bg-[#0056b3] text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#002d72] transition-colors shadow-lg shadow-blue-500/30">
                <Send className="w-5 h-5" /> Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};
