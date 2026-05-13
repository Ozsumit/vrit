"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

const mentors = [
  {
    name: "Saurav",
    lastName: "Raj Joshi",
    role: "Business Data Analyst Mentor",
    image: "/journey_0.png",
    doodle: "/journey_3.png", // Using another image as doodle for variety
  },
  {
    name: "Biru",
    lastName: "Maka Shrestha",
    role: "Quality Assurance Mentor",
    image: "/group_7_2_1.png",
    doodle: "/group_6_1_5.png",
  },
  {
    name: "Sailesh",
    lastName: "Adhikari",
    role: "Data Science & ML Mentor",
    image: "/group_4_1_2.png",
    doodle: "/group_2_1_4.png",
  },
];

const MentorCard = ({ mentor }: { mentor: typeof mentors[0] }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative h-[500px] lg:h-[620px] w-[300px] lg:w-[450px] transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Vertical Text Container */}
      <div className="absolute inset-0 overflow-visible">
          {/* Vertical Text Side Bar */}
          <div 
            className="absolute top-[20%] -right-12 lg:-right-16 flex flex-col items-center gap-1 origin-center rotate-90"
          >
             <h3 className="text-lg lg:text-2xl font-bold whitespace-nowrap">
                <span className="text-primary-500 uppercase">{mentor.name}</span> <span className="text-black uppercase">{mentor.lastName}</span>
             </h3>
             <p className="text-[10px] lg:text-xs font-semibold text-gray-400 whitespace-nowrap uppercase tracking-[0.2em]">
                {mentor.role}
             </p>
          </div>
      </div>

      {/* Main Image Card */}
      <div className="absolute top-0 left-0 w-full h-[420px] lg:h-[540px] rounded-[50px] overflow-hidden z-10 shadow-2xl border-4 border-white/50">
        <div className="relative w-full h-full bg-[#F3F4F6]">
          <Image 
            src={mentor.image} 
            alt={mentor.name} 
            fill 
            sizes="(max-width: 768px) 300px, 450px"
            className={`object-cover transition-transform duration-1000 ease-out ${isHovered ? 'scale-110' : 'scale-100'}`} 
          />
          
          {/* Doodle Overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div 
                className="absolute inset-0 z-20 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-primary-500/10 mix-blend-overlay" />
                <Image 
                  src={mentor.doodle} 
                  alt="doodle" 
                  fill 
                  className="object-cover opacity-80" 
                />
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="z-30 pointer-events-none"
                >
                    <span className="text-white font-black text-4xl lg:text-6xl uppercase tracking-tighter drop-shadow-2xl">
                      {mentor.name}
                    </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default function Masters() {
  const [emblaRef] = useEmblaCarousel({ 
    align: 'start', 
    containScroll: 'trimSnaps',
    dragFree: true,
    slidesToScroll: 1
  });

  return (
    <section className="py-24 overflow-hidden flex flex-col gap-16 bg-[#FDFDFD]">
      <div className="flex flex-col gap-8 lg:flex-row justify-between items-end universalPadding max-w-[1521px] mx-auto w-full">
        <div className="flex flex-col items-start gap-4">
          <p className="text-xs lg:text-lg text-gray-400 font-bold uppercase tracking-[0.3em]">Skill masters, here to level you up!</p>
          <h2 className="text-3xl lg:text-6xl font-black tracking-tight leading-none">
            Meet the <br /> <span className="text-primary-500">Masters of Skill-Building</span>
          </h2>
        </div>
        
        <button className="flex items-center gap-4 font-black text-lg lg:text-2xl group border-b-[3px] border-primary-500 pb-2 transition-colors hover:text-primary-500">
          Meet the Mentors
          <span className="transition-transform duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) group-hover:translate-x-3">
            <ArrowRight size={28} strokeWidth={3} className="text-primary-500" />
          </span>
        </button>
      </div>

      <div className="w-full pl-[6%] cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex gap-12 lg:gap-24">
          {mentors.map((mentor, idx) => (
            <div key={idx} className="flex-none">
              <MentorCard mentor={mentor} />
            </div>
          ))}
          {/* Duplicates for carousel fill */}
          {mentors.map((mentor, idx) => (
            <div key={`dup-${idx}`} className="flex-none">
              <MentorCard mentor={mentor} />
            </div>
          ))}
          {mentors.map((mentor, idx) => (
            <div key={`dup2-${idx}`} className="flex-none">
              <MentorCard mentor={mentor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
