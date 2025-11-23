import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OpeningScene from './components/OpeningScene';
import LoveStory from './components/LoveStory';
import Invitation3D from './components/Invitation3D';
import Reception from './components/Reception';
import Timeline from './components/Timeline';
import Gallery from './components/Gallery';
import MapSection from './components/Map';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

// Custom Cursor Component
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return (
    <>
      <div 
        className="cursor-dot hidden md:block"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />
      <div 
        className="cursor-outline hidden md:block"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />
    </>
  );
};

function App() {
  const [entered, setEntered] = useState(false);
  
  // Prevent scrolling during intro
  useEffect(() => {
    if (!entered) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [entered]);

  return (
    <div className="bg-slate-50 min-h-screen relative">
      <CustomCursor />
      <div className="noise-overlay" />
      
      <AnimatePresence mode="wait">
        {!entered && (
          <motion.div 
            key="intro"
            className="fixed inset-0 z-50"
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
          >
            <OpeningScene onEnter={() => setEntered(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {entered && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10"
        >
            <LoveStory />
            <Invitation3D />
            <Reception />
            <Timeline />
            <MapSection />
            <Gallery />
            <RSVP />
            <Footer />
        </motion.main>
      )}
    </div>
  );
}

export default App;