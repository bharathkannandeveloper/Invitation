import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <section className="py-24 bg-amber-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
        
        {/* Info Side */}
        <div className="md:w-1/3 text-center md:text-left z-10">
          <h2 className="font-serif text-4xl text-midnight mb-6">Getting There</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <h3 className="font-bold text-lg text-amber-800 mb-2">From Airport</h3>
              <p className="text-slate-600">Take Highway 101 South. Exit 42B toward Royal Avenue. (25 mins)</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-amber-100">
              <h3 className="font-bold text-lg text-amber-800 mb-2">Parking</h3>
              <p className="text-slate-600">Valet parking is available at the main entrance. Self-parking is to the west.</p>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-4 bg-midnight text-white rounded-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
            >
              <Navigation size={18} />
              <span>Start Navigation</span>
            </motion.button>
          </div>
        </div>

        {/* Illustrated Map Side */}
        <div className="md:w-2/3 w-full h-[400px] md:h-[500px] bg-[#e6ddd0] rounded-3xl relative overflow-hidden shadow-inner border-8 border-white">
          {/* Stylized Roads */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <path d="M-10 400 Q 150 350 300 400 T 600 300 T 900 100" fill="none" stroke="#fff" strokeWidth="20" />
            <path d="M-10 400 Q 150 350 300 400 T 600 300 T 900 100" fill="none" stroke="#cbd5e1" strokeWidth="12" strokeDasharray="10 5" />
          </svg>

          {/* Animated Car */}
          <motion.div
            className="absolute"
            animate={{
              offsetDistance: ["0%", "100%"]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              offsetPath: "path('M-10 400 Q 150 350 300 400 T 600 300 T 900 100')",
              width: '40px',
              height: '20px',
              backgroundColor: '#C5A059',
              borderRadius: '4px'
            }}
          >
            {/* Simple Car Shape */}
            <div className="w-full h-full bg-amber-600 rounded-sm relative shadow-lg">
                <div className="absolute -top-1 left-1 w-6 h-2 bg-amber-800 rounded-sm"></div>
            </div>
          </motion.div>

          {/* Venue Pin */}
          <div className="absolute top-[20%] right-[10%]">
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="text-rose-600"
             >
                <MapPin size={48} fill="currentColor" />
             </motion.div>
             <div className="bg-white px-3 py-1 rounded shadow text-xs font-bold whitespace-nowrap transform -translate-x-1/2">
                The Grand Palace
             </div>
          </div>
          
          {/* Decorative Trees */}
          <div className="absolute bottom-10 left-10 text-emerald-700 opacity-50">🌲🌲🌲</div>
          <div className="absolute top-10 left-1/2 text-emerald-700 opacity-50">🌲🌲</div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
