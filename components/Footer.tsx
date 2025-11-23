import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Moon } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-black text-white py-20 overflow-hidden">
        {/* Fireflies */}
        {[...Array(15)].map((_, i) => (
            <div 
                key={i} 
                className="firefly"
                style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 5}s`
                }}
            />
        ))}

        <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <div className="flex justify-center mb-6 text-gold-300">
                    <Moon size={40} />
                </div>
                
                <h2 className="font-script text-5xl md:text-7xl mb-8 text-white">Thank you</h2>
                <p className="font-serif text-xl md:text-2xl text-slate-300 mb-12">
                    For being part of our greatest adventure
                </p>

                <div className="flex justify-center items-center gap-2 text-gold-500 font-sans text-sm tracking-widest uppercase opacity-70">
                    <span>Made with</span>
                    <Heart size={14} fill="currentColor" />
                    <span>by Alex & Sarah</span>
                </div>
            </motion.div>
        </div>
        
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
