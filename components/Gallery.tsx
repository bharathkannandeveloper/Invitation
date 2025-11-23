import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
  { src: "https://picsum.photos/600/800?random=1", y: 0 },
  { src: "https://picsum.photos/600/400?random=2", y: 50 },
  { src: "https://picsum.photos/600/800?random=3", y: -50 },
  { src: "https://picsum.photos/600/800?random=4", y: 20 },
  { src: "https://picsum.photos/600/400?random=5", y: -30 },
  { src: "https://picsum.photos/600/800?random=6", y: 60 },
];

const Gallery: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={ref} className="py-32 px-4 bg-slate-900 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e293b,_#0f172a,_#000000)]" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-50 to-transparent z-10 opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="font-script text-7xl text-rose-100 mb-4"
          >
            Captured Moments
          </motion.h2>
          <p className="text-gold-200/80 font-serif italic text-xl">Fragments of a beautiful journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="space-y-12">
            {images.slice(0, 2).map((img, i) => (
               <GalleryItem key={i} src={img.src} index={i} />
            ))}
          </motion.div>
          
          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="space-y-12 pt-12 md:pt-0">
             {images.slice(2, 4).map((img, i) => (
               <GalleryItem key={i + 2} src={img.src} index={i + 2} />
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="space-y-12 pt-24 md:pt-0">
             {images.slice(4, 6).map((img, i) => (
               <GalleryItem key={i + 4} src={img.src} index={i + 4} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const GalleryItem: React.FC<{ src: string; index: number }> = ({ src, index }) => (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
      className="relative rounded-sm overflow-hidden shadow-2xl group cursor-pointer p-2 bg-white"
    >
      <div className="overflow-hidden relative">
        <img src={src} alt={`Memory ${index + 1}`} className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      <div className="pt-2 text-center font-handwriting text-slate-800 font-serif text-sm opacity-60">
         Memory No. {index + 1}
      </div>
    </motion.div>
);

export default Gallery;