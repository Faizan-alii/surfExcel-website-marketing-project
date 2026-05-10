import { motion } from 'framer-motion';
import { ArrowRight, Info, CheckCircle, Tag } from 'lucide-react';
import topload from '../assets/topload.jpg';
import frontload from '../assets/frontload.jpg';
import powder from '../assets/powder.jpg';
import quick from '../assets/quick.jpg';
import bar from '../assets/bar.jpg';
import gentle from '../assets/gentle.jpg';

const products = [
  {
    id: 1,
    name: 'Surf Excel Matic Liquid (Top Load)',
    tagline: '100% Tough Stain Removal in Machines',
    description: 'Specially formulated for top load washing machines. It penetrates fabrics quickly to remove tough stains in the machine itself.',
    price: 'Rs. 1,450',
    size: '1 Liter',
    image: topload,
    color: 'from-[#0056b3] to-[#00aaff]'
  },
  {
    id: 2,
    name: 'Surf Excel Matic Liquid (Front Load)',
    tagline: 'Designed for Front Load Machines',
    description: 'Low suds formula that ensures your front load machine works optimally while delivering superior stain removal.',
    price: 'Rs. 1,550',
    size: '1 Liter',
    image: frontload,
    color: 'from-[#002d72] to-[#0056b3]'
  },
  {
    id: 3,
    name: 'Surf Excel Washing Powder',
    tagline: 'The Original Blue Power',
    description: 'The iconic blue powder that Pakistani families have trusted for generations. Effectively removes deep-seated dirt.',
    price: 'Rs. 495',
    size: '1 KG',
    image: powder,
    color: 'from-[#00aaff] to-[#38bdf8]'
  },
  {
    id: 4,
    name: 'Surf Excel Quick Wash',
    tagline: 'Save Time, Save Water',
    description: 'Engineered with X-Tra Clean particles for quick stain removal. Saves up to 2 buckets of water per wash.',
    price: 'Rs. 1,050',
    size: '1 KG',
    image: quick,
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 5,
    name: 'Surf Excel Bar',
    tagline: 'Tough on Stains, Gentle on Hands',
    description: 'Direct application bar for targeted stain removal on collars and cuffs. Enriched with fresh fragrance.',
    price: 'Rs. 180',
    size: '250g',
    image: bar,
    color: 'from-blue-600 to-indigo-500'
  },
  {
    id: 6,
    name: 'Surf Excel Gentle Wash',
    tagline: 'Care for Your Delicates',
    description: 'No soda formula perfect for woolens, silks, and delicate fabrics. Maintains fabric softness and color.',
    price: 'Rs. 850',
    size: '500ml',
    image: gentle,
    color: 'from-pink-500 to-rose-400'

  }
];

export const Products = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-[#002d72] premium-gradient -skew-y-3 origin-top-left -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg"
          >
            Our <span className="text-[#00aaff]">Products</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto font-medium"
          >
            Explore the complete range of Surf Excel fabric care solutions designed for every Pakistani household.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,45,114,0.08)] group border border-slate-100 relative"
            >
              {/* Image Container with Gradient Overlay */}
              <div className="relative h-72 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-20 group-hover:opacity-10 transition-opacity z-10`} />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Price Tag Overlay */}
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg font-black text-[#002d72] flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#00aaff]" />
                  {product.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative">
                {/* Size Badge */}
                <div className="absolute -top-6 left-8 bg-[#002d72] text-white px-4 py-2 rounded-xl font-black shadow-lg text-sm border-2 border-white">
                  {product.size}
                </div>

                <h3 className="text-2xl font-black text-[#002d72] mb-2 leading-tight mt-4 group-hover:text-[#00aaff] transition-colors">
                  {product.name}
                </h3>
                <p className="text-[#0056b3] font-bold text-sm mb-4 uppercase tracking-wide">
                  {product.tagline}
                </p>
                <p className="text-slate-600 mb-8 line-clamp-3 font-medium">
                  {product.description}
                </p>

                <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                    <CheckCircle className="w-5 h-5" />
                    In Stock
                  </div>
                  <button className="flex items-center gap-2 text-[#0056b3] font-black hover:gap-4 transition-all">
                    Details <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
