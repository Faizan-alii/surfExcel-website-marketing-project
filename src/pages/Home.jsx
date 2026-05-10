import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, Star, Shield, Droplets, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import mudImg from '../assets/mud.png';
import happyImg from '../assets/happy(1).jpg';
import heroImg from '../assets/daag.jpg';

const BubbleBackground = () => {
  const [bubbles, setBubbles] = useState([]);

  useEffect(() => {
    const newBubbles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 80 + 20,
      delay: Math.random() * 10,
      duration: Math.random() * 15 + 10,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="bubble"
          style={{
            left: bubble.left,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDelay: `${bubble.delay}s`,
            animationDuration: `${bubble.duration}s`,
            bottom: '-100px',
          }}
        />
      ))}
    </div>
  );
};

// Animation Variants for reliable React scrolling
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export const Home = () => {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Cinematic Hero */}
      <section className="relative min-h-screen flex items-center pt-32 pb-40 overflow-hidden premium-gradient">
        <BubbleBackground />

        {/* Animated Liquid Background Elements */}
        <div className="absolute inset-0 opacity-50 z-0 pointer-events-none">
          <div className="absolute top-1/4 -left-1/4 w-3/4 h-3/4 bg-[#00aaff] rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-1/4 w-3/4 h-3/4 bg-white rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-6 relative z-30 flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl lg:w-3/5"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/40 mb-8 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              <div className="bg-white h-7 w-7 rounded-full flex items-center justify-center overflow-hidden p-0.5 shadow-inner">
                <img src="/surf-excel-logo.jpg" className="h-full w-full object-contain mix-blend-multiply" alt="Surf Excel" />
              </div>
              <span className="text-white text-sm font-black tracking-widest uppercase border-l pl-3 border-white/30">Pakistan's #1 Choice</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-7xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] mb-8 drop-shadow-2xl"
            >
              Daag Tou <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-[#00aaff] drop-shadow-none">
                Achay Hain
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl text-blue-50 mb-12 max-w-2xl leading-relaxed font-medium drop-shadow-md"
            >
              Experience the future of fabric care with Surf Excel.
              Our advanced liquid technology removes the toughest stains while keeping your clothes fresh and vibrant.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-6"
            >
              <Link to="/products" className="bg-white text-[#002d72] px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-[0_20px_40px_rgba(0,0,0,0.2)] flex items-center gap-3 group">
                Discover Products
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/dashboard" className="glass text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center gap-3 group border border-white/40">
                <Sparkles className="text-[#00aaff] group-hover:animate-spin" />
                Survey Dashboard
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Cover Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.3, type: "spring" }}
            className="hidden lg:block lg:w-2/5 relative z-10"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#00aaff] blur-[100px] opacity-40 animate-pulse" />
              {/* Using the user-provided official Surf Excel brand image */}
              <img
                src={heroImg}
                alt="Surf Excel - Daag Tou Achay Hain"
                className="relative z-10 w-full max-w-lg mx-auto drop-shadow-[0_45px_45px_rgba(0,45,114,0.4)] rounded-[40px] border-8 border-white/20 object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Curved Bottom Edge */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none">
          <svg className="relative block w-full h-[150px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,115.1,188.45,105.8,234.3,98.2,280.1,80.7,321.39,56.44Z" fill="#f8fafc"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section with Framer Motion (Reliable Scroll Animations) */}
      <section className="py-20 relative -mt-24 z-30 pointer-events-none">
        <div className="container mx-auto px-6 pointer-events-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { label: 'Families Trusted', value: '15M+', icon: Star, color: 'text-[#0056b3]', bg: 'bg-blue-100' },
              { label: 'Stains Removed', value: '1B+', icon: Sparkles, color: 'text-[#00aaff]', bg: 'bg-cyan-100' },
              { label: 'Product Range', value: '12+', icon: Droplets, color: 'text-[#002d72]', bg: 'bg-indigo-100' },
              { label: 'Quality Guarantee', value: '100%', icon: Shield, color: 'text-green-500', bg: 'bg-green-100' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white p-8 rounded-3xl border border-blue-50 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${stat.bg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <h3 className="text-4xl font-black text-[#002d72] mb-2">{stat.value}</h3>
                <p className="text-slate-500 font-bold uppercase tracking-wider text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust & Brand Section */}
      <section className="py-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/4" />

        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="lg:w-1/2"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-[#0056b3] font-black text-sm uppercase tracking-widest mb-6">
                <Star className="w-4 h-4" /> Our Philosophy
              </motion.div>
              <motion.h2 variants={fadeUp} className="text-5xl lg:text-6xl font-black text-[#002d72] mb-8 leading-tight">
                Empowering Kids to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0056b3] to-[#00aaff]">Learn & Grow</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                At Surf Excel Pakistan, we believe that dirt is good. It means your child is out there, experiencing the world, learning, falling, and growing. Leave the tough stains to us, while you focus on what matters.
              </motion.p>

              <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {['Advanced Stain Removal', 'Eco-friendly Formulas', 'Gentle on Fabric', 'Lasting Fragrance'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-5 h-5 text-[#00aaff]" />
                    </div>
                    <span className="text-slate-800 font-bold">{item}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp}>
                <Link to="/about" className="inline-flex items-center gap-3 bg-[#0056b3] text-white px-8 py-4 rounded-xl font-black text-lg hover:bg-[#002d72] transition-colors shadow-lg shadow-blue-500/20 group">
                  Discover Our Story
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative w-full"
            >
              <div className="grid grid-cols-2 gap-6 relative z-10">
                <motion.div
                  whileHover={{ y: -10 }}
                  className="rounded-3xl overflow-hidden shadow-2xl translate-y-12 border-8 border-white"
                >
                  <img src={mudImg} alt="Kids playing in mud" className="w-full h-full object-cover aspect-[4/5]" />
                </motion.div>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="rounded-3xl overflow-hidden shadow-2xl -translate-y-12 border-8 border-white"
                >
                  <img src={happyImg} alt="Happy family" className="w-full h-full object-cover aspect-[4/5]" />
                </motion.div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white rounded-full shadow-2xl z-20 flex items-center justify-center border-4 border-blue-50">
                <div className="text-center">
                  <div className="text-4xl font-black text-[#00aaff]">50+</div>
                  <div className="text-xs font-bold text-slate-500 uppercase">Years of Trust</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
