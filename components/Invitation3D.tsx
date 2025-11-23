import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { MapPin, Calendar, Clock } from 'lucide-react';

const Invitation3D: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Mouse tracking for tilt effect
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="min-h-screen bg-slate-200 flex flex-col items-center justify-center py-20 px-4 perspective-1000 overflow-hidden relative">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mb-16 text-center z-10"
      >
        <span className="text-gold-600 tracking-widest uppercase text-sm font-bold">You Are Cordially Invited</span>
        <h2 className="font-serif text-5xl md:text-6xl text-midnight mt-2 mb-4">The Invitation</h2>
        <p className="text-slate-500 font-sans flex items-center justify-center gap-2">
            Tap the envelope to reveal
        </p>
      </motion.div>

      {/* 3D Container */}
      <motion.div 
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-lg aspect-[3/4] cursor-pointer group"
        onClick={() => setIsOpen(!isOpen)}
        style={{
            rotateX: isOpen ? 0 : rotateX,
            rotateY: isOpen ? 180 : rotateY,
            transformStyle: "preserve-3d",
            transition: "all 0.1s ease" // slight smoothing for mouse move
        }}
        animate={{ 
            rotateY: isOpen ? 180 : 0, 
            scale: isOpen ? 1.1 : 1 
        }}
        transition={{ duration: 1, type: "spring", damping: 20 }}
      >
          {/* Front of Card (Envelope) */}
          <div className="absolute inset-0 backface-hidden bg-[#Fdfbf7] shadow-2xl rounded-xl border border-gold-100 flex flex-col items-center justify-center p-8 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] overflow-hidden">
             {/* Wax Seal */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                 <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-800 to-red-600 shadow-xl flex items-center justify-center border-4 border-red-900/20">
                    <span className="font-script text-4xl text-red-100">A&S</span>
                 </div>
             </div>
             
             {/* Envelope Flap visual */}
             <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-gold-50/50 to-transparent z-10" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
             
             <div className="border-4 double border-gold-400 p-8 w-full h-full flex flex-col items-center justify-between rounded-lg opacity-40 blur-[1px]">
                <div />
                <div className="text-center mt-32">
                    <h3 className="font-serif text-3xl text-midnight">Alex & Sarah</h3>
                </div>
             </div>
          </div>

          {/* Back of Card (Inside Details) */}
          <div 
            className="absolute inset-0 backface-hidden bg-[#fffcf5] shadow-2xl rounded-xl border-[16px] border-[#fffcf5] flex flex-col items-center justify-between text-center bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            {/* Inner Border */}
            <div className="w-full h-full border-2 border-gold-500 p-6 rounded-sm flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-gold-300 rounded-tl-3xl opacity-50" />
              <div className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-gold-300 rounded-tr-3xl opacity-50" />
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-gold-300 rounded-bl-3xl opacity-50" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-gold-300 rounded-br-3xl opacity-50" />

              <span className="font-script text-gold-600 text-3xl mt-4">Together with their families</span>
              
              <div className="my-auto relative">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: isOpen ? 1 : 0.8, opacity: isOpen ? 1 : 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    <h2 className="font-serif text-5xl text-midnight mb-2">Alex Johnson</h2>
                    <span className="font-script text-3xl text-gold-500 block my-2">&</span>
                    <h2 className="font-serif text-5xl text-midnight mt-2">Sarah Williams</h2>
                </motion.div>
              </div>

              <div className="space-y-6 font-serif text-midnight w-full">
                <div className="border-t border-b border-gold-200 py-6 space-y-2">
                  <div className="flex items-center justify-center gap-3 text-gold-700">
                    <Calendar size={18} />
                    <p className="text-xl uppercase tracking-widest">Saturday, Oct 24th</p>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-slate-600">
                    <Clock size={18} />
                    <p className="text-lg italic">Four O'Clock in the afternoon</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-1">
                  <MapPin className="text-gold-700 mb-2" size={24} />
                  <p className="font-bold text-xl uppercase tracking-wide">The Grand Palace Hotel</p>
                  <p className="text-sm text-slate-500 font-sans">123 Royal Avenue, Beverly Hills, CA</p>
                </div>
              </div>

              <div className="mt-auto pt-6">
                <p className="font-script text-3xl text-gold-500">Reception to follow</p>
              </div>
            </div>
          </div>
      </motion.div>
    </section>
  );
};

export default Invitation3D;