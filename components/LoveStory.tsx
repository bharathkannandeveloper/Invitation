import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Heart, MapPin, Coffee, Stars, Music } from 'lucide-react';
import { StoryMilestone } from '../types';

const milestones: StoryMilestone[] = [
  {
    id: 1,
    title: "The Encounter",
    description: "A chance encounter at a local coffee shop. He spilled his latte, she laughed.",
    date: "September 12, 2019",
    icon: 'coffee'
  },
  {
    id: 2,
    title: "First Spark",
    description: "A walk under the city lights that turned into a conversation lasting until dawn.",
    date: "September 20, 2019",
    icon: 'heart'
  },
  {
    id: 3,
    title: "Adventures",
    description: "From mountain hikes to beach sunsets, exploring the world hand in hand.",
    date: "2020 - 2022",
    icon: 'map'
  },
  {
    id: 4,
    title: "The Question",
    description: "Under a canopy of stars, he knelt down, and she said yes to forever.",
    date: "December 24, 2023",
    icon: 'stars'
  }
];

const MilestoneCard: React.FC<{ item: StoryMilestone; index: number }> = ({ item, index }) => {
  const isEven = index % 2 === 0;
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'heart': return <Heart className="text-rose-500" size={24} />;
      case 'coffee': return <Coffee className="text-amber-700" size={24} />;
      case 'map': return <MapPin className="text-emerald-600" size={24} />;
      case 'stars': return <Stars className="text-gold-500" size={24} />;
      default: return <Heart size={24} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
      className={`flex items-center justify-between w-full mb-32 relative ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Content Side */}
      <motion.div 
        whileHover={{ scale: 1.02, rotateY: isEven ? 2 : -2 }}
        className={`w-5/12 relative group perspective-1000 ${isEven ? 'text-right pr-12' : 'text-left pl-12'}`}
      >
        <div className="absolute inset-0 bg-gold-200/20 blur-[50px] rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
        
        <h3 className="font-serif text-3xl md:text-5xl text-midnight mb-3 relative z-10">{item.title}</h3>
        <p className="font-sans text-gold-600 font-bold mb-3 tracking-widest text-sm relative z-10">{item.date}</p>
        <p className="font-serif text-slate-600 leading-relaxed text-lg italic relative z-10">"{item.description}"</p>
      </motion.div>

      {/* Center Icon */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center">
        <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-16 h-16 rounded-full bg-white border-4 border-gold-300 flex items-center justify-center shadow-[0_0_30px_rgba(197,160,89,0.3)] z-10 relative"
        >
            <div className="absolute inset-0 rounded-full border border-gold-500 animate-ping opacity-20" />
            {getIcon(item.icon)}
        </motion.div>
      </div>

      {/* Empty Side */}
      <div className="w-5/12" />
    </motion.div>
  );
};

const LoveStory: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  return (
    <section className="relative py-40 bg-rose-50 overflow-hidden" ref={containerRef}>
      {/* Background Atmosphere */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }} className="absolute top-20 right-[10%] opacity-10 text-gold-600">
        <Heart size={200} fill="currentColor" />
      </motion.div>
      <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [0, 300]) }} className="absolute bottom-40 left-[5%] opacity-10 text-rose-400">
        <Stars size={150} fill="currentColor" />
      </motion.div>

      <div className="max-w-5xl mx-auto px-4 relative">
        <div className="text-center mb-32">
          <motion.span 
             initial={{ opacity: 0, letterSpacing: "0em" }} 
             whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
             transition={{ duration: 1 }}
             className="text-gold-600 uppercase font-bold text-sm block mb-4"
          >
            The Timeline
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-script text-6xl md:text-8xl text-midnight"
          >
            Our Love Story
          </motion.h2>
        </div>

        <div className="relative">
          {/* SVG Animated Path */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-20 h-full overflow-visible pointer-events-none hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 100 1200" preserveAspectRatio="none">
               <motion.path
                 d="M 50 0 C 50 0, 80 150, 50 300 C 20 450, 50 600, 50 600 C 50 600, 80 750, 50 900 C 20 1050, 50 1200, 50 1200"
                 fill="none"
                 stroke="#EAD89C"
                 strokeWidth="3"
                 style={{ pathLength }}
               />
            </svg>
          </div>
          
          {/* Vertical line for Mobile */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold-200 -translate-x-1/2 md:hidden" />

          {milestones.map((item, index) => (
            <MilestoneCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveStory;