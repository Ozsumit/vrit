"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const journeySteps = [
  {
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    description: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
    bgColor: "#F45B5B",
    mainImg: "/journey_0.png",
    sideImgs: ["/group_7_2_1.png", "/group_4_1_2.png"],
    alignment: "right" as const,
  },
  {
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    description: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery.",
    bgColor: "#5492A0",
    mainImg: "/journey_3.png",
    sideImgs: ["/group_2_1_4.png", "/group_6_1_5.png"],
    alignment: "left" as const,
  },
  {
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    description: "Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own.",
    bgColor: "#6C64A8",
    mainImg: "/journey_6.png",
    sideImgs: ["/group_3_1_7.png", "/group_8_1_8.png", "/group_9_2_9.png"],
    alignment: "right" as const,
  },
  {
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    description: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    bgColor: "#A88964",
    mainImg: "/journey_10.png",
    sideImgs: ["/1_1_11.png", "/group_1_1_fkjdyhj_12.png", "/group_5_1_13.png"],
    alignment: "left" as const,
  },
];

const JourneyCard = ({ step }: { step: typeof journeySteps[0] }) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % step.sideImgs.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + step.sideImgs.length) % step.sideImgs.length);
  };

  return (
    <div className="relative group w-full aspect-[16/9] lg:aspect-auto lg:h-[380px]">
      {/* Front Card (Slides away on hover) */}
      <motion.div
        className="rounded-[40px] absolute inset-0 z-10 w-full h-full pointer-events-auto overflow-hidden shadow-lg"
        style={{ backgroundColor: step.bgColor }}
        initial={false}
        whileHover={{
          x: step.alignment === "right" ? "-105%" : "105%",
          opacity: 0,
          transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
        }}
      >
        <div className={`h-full w-full relative p-8 lg:p-12 flex flex-col ${step.alignment === "right" ? "items-end text-right" : "items-start text-left"}`}>
            {/* Bouncing Image */}
            <div 
              className={`absolute w-[60%] h-[120%] z-10 bottom-0 ${step.alignment === "right" ? "left-0" : "right-0"}`}
            >
                 <div className="relative w-full h-full animate-bounce-smooth" style={{ "--bounce-height": "20px", "--bounce-duration": "4s" } as any}>
                    <Image 
                      src={step.mainImg} 
                      alt="Journey" 
                      fill 
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain" 
                      priority
                    />
                 </div>
            </div>

            {/* Text Content */}
            <div className={`relative flex flex-col gap-4 lg:gap-6 z-20 max-w-[65%] lg:max-w-[55%]`}>
                <div>
                    <h3 className="text-white text-xl lg:text-4xl font-bold leading-tight mb-2">{step.title}</h3>
                    <p className="text-sm lg:text-2xl font-medium text-white/90">{step.subtitle}</p>
                </div>
                <p className="text-xs lg:text-lg text-white/80 font-light leading-relaxed">
                  {step.description}
                </p>
            </div>
        </div>
      </motion.div>

      {/* Back Card (Revealed on hover) */}
      <div className="absolute inset-0 z-0">
        <div style={{ backgroundColor: step.bgColor }} className="h-full w-full rounded-[40px] overflow-hidden relative shadow-inner border-4 border-white/10">
          <div className="flex h-full transition-transform duration-700 cubic-bezier(0.4, 0, 0.2, 1)" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {step.sideImgs.map((img, idx) => (
              <div key={idx} className="w-full h-full flex-shrink-0 relative">
                <Image 
                  src={img} 
                  alt={`Step ${idx}`} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top p-6" 
                />
              </div>
            ))}
          </div>
          
          {/* Controls */}
          <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex justify-between z-20 pointer-events-none">
            <button 
              onClick={prevSlide}
              className="pointer-events-auto bg-white/95 p-3 rounded-full hover:bg-white transition-all shadow-lg active:scale-95"
            >
              <ArrowLeft size={24} className="text-gray-800" />
            </button>
            <button 
              onClick={nextSlide}
              className="pointer-events-auto bg-white/95 p-3 rounded-full hover:bg-white transition-all shadow-lg active:scale-95"
            >
              <ArrowRight size={24} className="text-gray-800" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Journey() {
  return (
    <section className="universalPadding flex flex-col gap-12 py-16 max-w-[1521px] mx-auto">
      <div className="flex flex-col items-start gap-2">
        <h2 className="text-sm lg:text-2xl font-medium text-gray-500 uppercase tracking-wider">Your SkillShikshya Journey</h2>
        <p className="text-2xl lg:text-4xl font-bold leading-tight">
          <span className="text-primary-500">Step</span> In.{" "}
          <span className="text-primary-500">Skill</span> Up.{" "}
          <span className="text-primary-500">Stand</span> Out. 🚀
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        {journeySteps.map((step, idx) => (
          <JourneyCard key={idx} step={step} />
        ))}
      </div>
    </section>
  );
}
