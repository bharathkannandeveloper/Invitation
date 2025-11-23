import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, Sparkles } from 'lucide-react';

const RSVP: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', guests: 1, attending: 'yes' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confetti, setConfetti] = useState<number[]>([]);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Trigger massive confetti burst
    setConfetti(Array.from({ length: 80 }).map((_, i) => i));
  };

  return (
    <section className="py-32 bg-white relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(197,160,89,0.1),transparent_50%)]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-100 rounded-full blur-[100px] opacity-40 pointer-events-none" />

        {/* Confetti Overlay */}
        {confetti.map((i) => (
            <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full z-50"
                initial={{ 
                    x: "50vw", 
                    y: "50vh",
                    scale: 0
                }}
                animate={{ 
                    y: ["50vh", -100, window.innerHeight], 
                    x: ["50vw", Math.random() * window.innerWidth],
                    rotate: [0, 360 * 3],
                    scale: [0, 1.5, 1],
                    opacity: [1, 1, 0]
                }}
                transition={{ duration: Math.random() * 3 + 2, ease: "circOut" }}
                style={{ 
                    backgroundColor: ['#C5A059', '#F9F1D8', '#E11D48'][Math.floor(Math.random() * 3)] 
                }}
            />
        ))}

      <div className="max-w-2xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block"
            >
               <span className="text-gold-500 font-sans tracking-[0.3em] uppercase text-sm font-bold flex items-center justify-center gap-2">
                 <Sparkles size={14} /> Join Us <Sparkles size={14} />
               </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="font-script text-6xl md:text-7xl text-midnight mt-4 mb-2"
            >
              RSVP
            </motion.h2>
            <p className="text-slate-500 font-serif italic">Kindly respond by September 1st, 2025</p>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-8 md:p-12 border border-white relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />

            <AnimatePresence mode='wait'>
                {!isSubmitted ? (
                    <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onSubmit={handleSubmit}
                        className="space-y-8"
                    >
                        <div className="relative group">
                            <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${focusedField === 'name' || formState.name ? '-top-3 text-xs text-gold-600 bg-white px-2' : 'top-3 text-slate-400'}`}>
                                Your Full Name
                            </label>
                            <input 
                                required
                                type="text" 
                                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all"
                                value={formState.name}
                                onFocus={() => setFocusedField('name')}
                                onBlur={() => setFocusedField(null)}
                                onChange={e => setFormState({...formState, name: e.target.value})}
                            />
                        </div>

                        <div>
                            <span className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wider">Will you be attending?</span>
                            <div className="grid grid-cols-2 gap-6">
                                {['yes', 'no'].map((option) => (
                                    <label key={option} className="relative cursor-pointer group">
                                        <input 
                                            type="radio" 
                                            name="attending" 
                                            value={option}
                                            checked={formState.attending === option}
                                            onChange={() => setFormState({...formState, attending: option})}
                                            className="peer sr-only"
                                        />
                                        <div className="text-center py-4 rounded-xl border border-slate-200 bg-slate-50 peer-checked:bg-gold-500 peer-checked:text-white peer-checked:border-gold-500 peer-checked:shadow-lg peer-checked:shadow-gold-500/30 transition-all duration-300 group-hover:-translate-y-1">
                                            <span className="font-serif text-lg">
                                                {option === 'yes' ? 'Joyfully Accept' : 'Regretfully Decline'}
                                            </span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Number of Guests</label>
                             <select 
                                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none transition-all cursor-pointer"
                                value={formState.guests}
                                onChange={e => setFormState({...formState, guests: parseInt(e.target.value)})}
                             >
                                 {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                             </select>
                        </div>

                        {/* ADVANCED SUBMIT BUTTON */}
                        <motion.button 
                            type="submit"
                            whileHover={{ 
                                scale: 1.02, 
                                boxShadow: "0 0 25px rgba(197, 160, 89, 0.6)" 
                            }}
                            whileTap={{ scale: 0.96 }}
                            className="relative w-full py-5 overflow-hidden rounded-xl bg-gradient-to-r from-gold-500 to-gold-700 text-white shadow-xl group"
                        >
                            {/* Shimmer Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] w-full" style={{ transform: 'skewX(-20deg)' }} />
                            
                            <div className="relative z-10 flex items-center justify-center gap-3 font-serif text-xl tracking-wide">
                                <span>Confirm Attendance</span>
                                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </div>
                        </motion.button>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16"
                    >
                        <div className="relative inline-block mb-8">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 relative z-10"
                            >
                                <Check className="text-white w-12 h-12" strokeWidth={3} />
                            </motion.div>
                            <motion.div 
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="absolute inset-0 bg-green-500 rounded-full"
                            />
                        </div>
                        <h3 className="font-serif text-4xl text-midnight mb-4">It's Official!</h3>
                        <p className="text-slate-600 text-lg font-light">
                            Your response has been recorded.<br/>
                            We are counting down the days to celebrate with you.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVP;