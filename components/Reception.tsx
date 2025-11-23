import React from 'react';
import { motion } from 'framer-motion';
import { Wine, Music, Clock } from 'lucide-react';

const Reception: React.FC = () => {
  return (
    <section className="relative py-24 bg-midnight text-gold-100 overflow-hidden">
      {/* Bubble Animation */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-gold-500/30"
          initial={{
            bottom: -50,
            left: `${Math.random() * 100}%`,
            width: Math.random() * 20 + 10,
            height: Math.random() * 20 + 10,
            opacity: 0
          }}
          whileInView={{
            bottom: "120%",
            opacity: [0, 0.5, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 10,
            ease: "linear"
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-script text-6xl md:text-8xl text-gold-300 drop-shadow-lg"
          >
            The Reception
          </motion.h2>
          <p className="font-serif text-xl mt-4 text-slate-300">Dinner, Dancing & Happily Ever After</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: <Clock size={32} />, title: "Time", text: "6:00 PM - Midnight" },
            { icon: <Wine size={32} />, title: "Venue", text: "Grand Ballroom" },
            { icon: <Music size={32} />, title: "Dress Code", text: "Black Tie Optional" }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="glass-panel p-8 rounded-2xl text-center border border-gold-500/20 hover:border-gold-500/50 transition-colors"
            >
              <div className="flex justify-center mb-4 text-gold-500">
                {item.icon}
              </div>
              <h3 className="font-serif text-2xl mb-2 text-gold-100">{item.title}</h3>
              <p className="font-sans text-slate-400">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reception;
