import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Music, CalendarCheck, Utensils } from 'lucide-react';
import { EventDetail } from '../types';

const events: EventDetail[] = [
  { id: 1, title: "The Ceremony", time: "4:00 PM", location: "Garden Gazebo", icon: "rings" as any },
  { id: 2, title: "Cocktail Hour", time: "5:00 PM", location: "Sunset Terrace", icon: "cheers" as any },
  { id: 3, title: "Photoshoot", time: "5:30 PM", location: "Main Grounds", icon: "camera" },
  { id: 4, title: "Grand Entrance", time: "6:30 PM", location: "Ballroom", icon: "music" },
  { id: 5, title: "Dinner Served", time: "7:00 PM", location: "Ballroom", icon: "cheers" as any }, // Using Utensils icon manually below
];

const Timeline: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

  return (
    <section ref={targetRef} className="h-[300vh] bg-rose-50 relative">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute top-10 left-10 z-10">
          <h2 className="font-serif text-4xl text-midnight">Event Schedule</h2>
          <p className="text-gold-700">Scroll to explore timeline</p>
        </div>

        <motion.div style={{ x }} className="flex gap-10 px-20">
          {events.map((event) => (
            <div key={event.id} className="relative group min-w-[300px] md:min-w-[400px]">
              <div className="w-full h-[400px] bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center border border-slate-100 transition-transform duration-300 group-hover:-translate-y-4">
                <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mb-6 text-rose-500">
                  {event.icon === 'camera' && <Camera size={32} />}
                  {event.icon === 'music' && <Music size={32} />}
                  {(event.icon as any) === 'rings' && <CalendarCheck size={32} />}
                  {(event.icon as any) === 'cheers' && <Utensils size={32} />}
                </div>
                <h3 className="font-serif text-3xl text-center text-midnight mb-2">{event.title}</h3>
                <div className="w-10 h-1 bg-gold-400 mb-4"></div>
                <p className="font-sans font-bold text-lg text-gold-600">{event.time}</p>
                <p className="text-slate-500">{event.location}</p>
              </div>
              
              {/* Connector line effect */}
              <div className="absolute top-1/2 -right-10 w-10 h-0.5 bg-slate-300 hidden md:block"></div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
