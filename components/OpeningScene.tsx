import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface OpeningSceneProps {
  onEnter: () => void;
}

const OpeningScene: React.FC<OpeningSceneProps> = ({ onEnter }) => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth mouse movement for parallax
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const backgroundX = useTransform(springX, [-0.5, 0.5], ['-5%', '5%']);
  const backgroundY = useTransform(springY, [-0.5, 0.5], ['-5%', '5%']);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-midnight perspective-1000">
      {/* Dynamic Background Layer */}
      <motion.div 
        style={{ x: backgroundX, y: backgroundY, scale: 1.1 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e293b_0%,_#0f172a_100%)]"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
      </motion.div>
      
      {/* Moving Light Source (Simulated Sun/Moon) */}
      <motion.div 
        style={{ 
            x: useTransform(springX, [-0.5, 0.5], [100, -100]),
            y: useTransform(springY, [-0.5, 0.5], [50, -50]),
        }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[120px]" 
      />

      {/* Advanced Particles */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-gold-200"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0,
            scale: 0
          }}
          animate={{
            y: [null, Math.random() * -200],
            x: [null, (Math.random() - 0.5) * 50],
            opacity: [0, Math.random() * 0.8, 0],
            scale: [0, Math.random() * 3, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
        />
      ))}

      <div className="z-10 text-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
             <Sparkles className="text-gold-300 w-12 h-12 opacity-80" />
          </motion.div>
          <h2 className="text-gold-300 tracking-[0.5em] uppercase text-sm md:text-base mt-6 font-sans font-light">
            The Beginning of Forever
          </h2>
        </motion.div>

        {/* Cinematic Title Reveal */}
        <div className="relative">
             <motion.h1
                initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                transition={{ delay: 0.5, duration: 1.8, ease: "circOut" }}
                className="font-script text-7xl md:text-9xl lg:text-[10rem] text-transparent bg-clip-text bg-gradient-to-b from-white via-gold-100 to-gold-400 mb-8 drop-shadow-[0_0_30px_rgba(197,160,89,0.3)] leading-tight"
            >
                Alex <span className="text-gold-500 font-serif text-5xl md:text-7xl align-middle mx-4">&</span> Sarah
            </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <button
            onClick={onEnter}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative px-12 py-4 bg-transparent border border-gold-500/50 text-gold-300 font-serif tracking-[0.2em] uppercase text-sm transition-all duration-700 hover:border-gold-400 overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 w-full h-full bg-gold-500/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            
            <span className="relative z-10 flex items-center gap-3">
              Enter Our World
              <motion.span
                animate={{ x: isHovered ? 5 : 0, opacity: isHovered ? 1 : 0.7 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowRight size={16} />
              </motion.span>
            </span>
          </button>
        </motion.div>
      </div>

      {/* Cinematic Vignette & Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0.9)_100%)]" />
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
    </div>
  );
};

export default OpeningScene;