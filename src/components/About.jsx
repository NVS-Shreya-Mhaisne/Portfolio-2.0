import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assests/profile.jpeg';
import trekImg from '../assests/trek.jpg';
import photoImg from '../assests/photo.jpg';
import coffeeImg from '../assests/coffee.jpg';
import danceImg from '../assests/dance.jpg';

const placeholderPhotos = [
  {
    id: 1,
    title: "Sahyadri Trails",
    tech: "Hiking Maharashtra fort paths",
    image: trekImg,
    color: "from-emerald-500/15 via-emerald-500/5 to-transparent",
    hoverColor: "group-hover:from-emerald-500/30 group-hover:to-emerald-500/10",
    borderColor: "border-emerald-500/20 group-hover:border-emerald-500/40",
    glowColor: "rgba(16,185,129,0.15)",
    badge: "Outdoors",
    icon: (
      <svg className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 21h18M3 21l8-14 4 7 3-5 3 12" />
      </svg>
    )
  },
  {
    id: 2,
    title: "Captured Frames",
    tech: "Street scenery & monsoons",
    image: photoImg,
    color: "from-cyan-500/15 via-cyan-500/5 to-transparent",
    hoverColor: "group-hover:from-cyan-500/30 group-hover:to-cyan-500/10",
    borderColor: "border-cyan-500/20 group-hover:border-cyan-500/40",
    glowColor: "rgba(6,182,212,0.15)",
    badge: "Photography",
    icon: (
      <svg className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    id: 3,
    title: "Caffeine & Coding",
    tech: "Espresso & morning logic",
    image: coffeeImg,
    color: "from-amber-500/15 via-amber-500/5 to-transparent",
    hoverColor: "group-hover:from-amber-500/30 group-hover:to-amber-500/10",
    borderColor: "border-amber-500/20 group-hover:border-amber-500/40",
    glowColor: "rgba(245,158,11,0.15)",
    badge: "Routine",
    icon: (
      <svg className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 8h1a4 4 0 010 8h-1M2 8h14v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 2v3M10 2v3M14 2v3" />
      </svg>
    )
  },
  {
    id: 4,
    title: "Rhythm & Dance",
    tech: "Contemporary & classical styles",
    image: danceImg,
    color: "from-pink-500/15 via-pink-500/5 to-transparent",
    hoverColor: "group-hover:from-pink-500/30 group-hover:to-pink-500/10",
    borderColor: "border-pink-500/20 group-hover:border-pink-500/40",
    glowColor: "rgba(244,63,94,0.15)",
    badge: "Dance",
    icon: (
      <svg className="w-8 h-8 text-pink-400 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    )
  }
];

export default function About({ setActivePage }) {
  const cardVariants = [
    {
      stacked: { rotate: -6, x: -8, y: 4, zIndex: 10 },
      hover: { rotate: -18, x: -200, y: -12, zIndex: 10 }
    },
    {
      stacked: { rotate: -2, x: -3, y: 0, zIndex: 20 },
      hover: { rotate: -6, x: -105, y: -4, zIndex: 20 }
    },
    {
      stacked: { rotate: 2, x: 3, y: -4, zIndex: 30 },
      hover: { rotate: 6, x: -15, y: -4, zIndex: 30 }
    },
    {
      stacked: { rotate: 6, x: 8, y: -8, zIndex: 40 },
      hover: { rotate: 18, x: 80, y: -12, zIndex: 40 }
    }
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center gap-6 lg:gap-8 pt-32 lg:pt-40 pb-16 text-neutral-800 dark:text-[#fafafa] transition-colors duration-300 select-none bg-transparent overflow-y-auto">

      {/* Back Button */}
      <motion.button
        onClick={() => setActivePage && setActivePage('home')}
        className="fixed top-20 left-6 md:top-6 md:left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200/60 dark:border-white/10 bg-[#fafafa]/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md text-neutral-600 dark:text-neutral-350 font-sans text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-200 cursor-pointer"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18, delay: 0.05 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
        </svg>
        Back
      </motion.button>

      {/* BACKGROUND EFFECTS */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-[10%] left-[20%] w-[300px] h-[300px] rounded-full bg-[#ff5500]/5 filter blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-[#f8a8b8]/10 filter blur-[120px]" />
      </div>

      <div className="max-w-[1100px] lg:max-w-7xl w-full mx-auto px-6 md:px-12 z-10 relative flex flex-col justify-center gap-6 lg:gap-8 shrink-0">

        {/* 1. TOP ROW: TITLE & BIO GRID */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-16 w-full">

          {/* Left Column: Polaroid Photo */}
          <motion.div
            className="w-full lg:w-[28%] max-w-[280px] sm:max-w-[320px] lg:max-w-[210px] shrink-0"
            initial={{ opacity: 0, y: 25, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.2 }}
          >
            {/* Polaroid Frame */}
            <div className="bg-[#fafafa] dark:bg-[#0a0a0a] p-2.5 pb-10 shadow-[0_15px_35px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-neutral-100 dark:border-white/5 rounded-sm relative group hover:rotate-0 hover:scale-[1.01] transition-all duration-500">
              <div className="w-full aspect-[4/5] bg-neutral-100 dark:bg-neutral-900 overflow-hidden border border-neutral-200 dark:border-neutral-800">
                <img
                  src={profileImg}
                  alt="Shreya"
                  className="w-full h-full object-cover object-center transition-all duration-750 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-3 left-3 right-3 font-mono text-[8px] tracking-widest text-neutral-400 dark:text-neutral-500 uppercase select-none">
                Shreya // Developer
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Content */}
          <div className="flex-1 flex flex-col items-start text-left gap-2 lg:gap-3 w-full">

            <div className="flex items-center gap-1.5 text-[#ce5670] dark:text-[#f8a8b8] font-sans text-xs font-bold tracking-widest uppercase">
              <span className="text-[#ce5670] dark:text-[#f8a8b8] font-black text-sm">✦</span>
              <span>ABOUT ME</span>
            </div>

            <h1 className="font-sans text-3xl sm:text-4xl lg:text-4xl xl:text-[2.6rem] font-extrabold tracking-tight text-neutral-900 dark:text-white leading-none">
              a little about myself
            </h1>

            <div className="flex flex-col gap-2.5 lg:gap-2 text-neutral-600 dark:text-neutral-350 font-sans text-xs sm:text-sm lg:text-base xl:text-lg leading-relaxed font-light mt-1 select-text">
              <p>
                My journey into software development started with a curiosity for how complex systems operate under the hood. I began by coding custom web platforms, designing interactive applications, and experimenting with frontend frameworks. Over the years, I've developed a passion for writing clean, scalable code and building modern digital solutions.
              </p>
              <p>
                Today, I focus on engineering premium web experiences and robust applications. I thrive at the intersection of performance, responsive UI design, and efficient database architectures. I enjoy taking ideas from concept to high-quality code that provides value to users.
              </p>
            </div>

            <span className="font-signature text-4xl sm:text-5xl lg:text-5xl text-[#ce5670] dark:text-[#f8a8b8] select-none mt-1 block leading-none">
              Shreya.
            </span>
          </div>

        </div>

        {/* 2. OUTSIDE OF CODING: TWO COLUMN LAYOUT (Left text, right stacked fanning cards) */}
        <motion.div 
          className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 mt-14 sm:mt-20 lg:mt-10 z-10 relative"
          initial="stacked"
          whileHover="hover"
          animate="stacked"
        >
          {/* Left Column: Heading & Description */}
          <div className="flex flex-col items-start text-left max-w-xl lg:max-w-md xl:max-w-lg gap-3 shrink-0">
            <div className="flex items-center gap-1.5 text-[#ce5670] dark:text-[#f8a8b8] font-sans text-xs font-bold tracking-widest uppercase">
              <span className="text-[#ce5670] dark:text-[#f8a8b8] font-black mr-1">//</span>
              <span>OUTSIDE OF CODING</span>
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white leading-none uppercase">
              beyond the editor
            </h2>
            <p className="text-neutral-600 dark:text-neutral-350 text-xs sm:text-sm lg:text-base leading-relaxed font-light mt-1">
              When I close the IDE, I love hiking Sahyadri fort trails, street photography, Dancing, and listening to lofi music.
            </p>
          </div>

          {/* Right Column: Stacked & Fanning Cards */}
          {/* Mobile Layout: A responsive grid where all cards are fully visible without hover dependency */}
          <div className="w-full grid grid-cols-1 xs:grid-cols-2 gap-4 mt-6 select-none lg:hidden">
            {placeholderPhotos.slice(0, 4).map((photo) => (
              <motion.div
                key={photo.id}
                className={`relative rounded-2xl border ${photo.borderColor} bg-white/60 dark:bg-[#0a0a0a]/60 backdrop-blur-md p-5 flex flex-col justify-between overflow-hidden group shadow-md min-h-[180px]`}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Photo */}
                <img 
                  src={photo.image} 
                  alt="" 
                  className="absolute inset-0 w-full h-full object-cover opacity-12 pointer-events-none z-0" 
                />
                
                {/* Gradient vignette for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent z-1 pointer-events-none" />

                <div className="flex items-center justify-between z-10">
                  <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/15 flex items-center justify-center backdrop-blur-sm">
                    {photo.icon}
                  </div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#f8a8b8] font-bold">
                    {photo.badge}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 z-10 text-left mt-6">
                  <h3 className="text-white text-base font-bold tracking-tight leading-tight">
                    {photo.title}
                  </h3>
                  <p className="text-neutral-300 text-[11px] font-mono lowercase">
                    {photo.tech}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop Layout: Stacked & Fanning Cards */}
          <div className="flex-1 hidden lg:flex justify-center lg:justify-end items-center relative h-[360px] sm:h-[420px] lg:h-[460px] w-full mt-6 lg:mt-0 select-none pr-0 lg:pr-24">
            <div className="relative w-[210px] h-[280px] sm:w-[240px] sm:h-[320px] lg:w-[270px] lg:h-[350px]">
              {placeholderPhotos.slice(0, 4).map((photo, index) => (
                <motion.div
                  key={photo.id}
                  variants={cardVariants[index]}
                  className={`absolute inset-0 rounded-2xl border ${photo.borderColor} ${photo.hoverColor} bg-white/60 dark:bg-[#0a0a0a]/60 backdrop-blur-md p-5 flex flex-col justify-between overflow-hidden group cursor-pointer shadow-lg`}
                  style={{
                    transformOrigin: 'bottom center',
                    boxShadow: 'inset 0 0 15px rgba(255, 255, 255, 0.02)'
                  }}
                  whileHover={{
                    scale: 1.06,
                    zIndex: 50,
                    y: -24,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  transition={{ type: "spring", stiffness: 350, damping: 26, mass: 0.5 }}
                >
                  {/* Background Photo */}
                  <img 
                    src={photo.image} 
                    alt="" 
                    className="absolute inset-0 w-full h-full object-cover opacity-12 group-hover:opacity-24 transition-opacity duration-300 pointer-events-none z-0" 
                  />

                  {/* Gradient vignette for text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent z-1 pointer-events-none" />

                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-lg z-2"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${photo.glowColor}, transparent 60%)`
                    }}
                  />

                  <div className="absolute top-3.5 right-3.5 flex gap-1 items-center z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[#ce5670]/60 dark:group-hover:bg-[#f8a8b8]/60 transition-colors duration-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:bg-[#ce5670]/60 dark:group-hover:bg-[#f8a8b8]/60 transition-colors duration-500" />
                  </div>

                  <div className="w-11 h-11 rounded-xl bg-black/40 border border-white/15 flex items-center justify-center backdrop-blur-sm z-10 group-hover:border-[#ce5670]/30 dark:group-hover:border-[#f8a8b8]/30 transition-all duration-500">
                    <div className="scale-100">
                      {photo.icon}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 z-10 text-left">
                    <span className="text-[9px] uppercase font-mono tracking-widest text-[#f8a8b8] font-bold">
                      {photo.badge}
                    </span>
                    <h3 className="text-white text-base sm:text-lg font-bold tracking-tight leading-tight">
                      {photo.title}
                    </h3>
                    <p className="text-neutral-300 text-[11px] font-mono lowercase">
                      {photo.tech}
                    </p>
                  </div>

                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-white/5 to-transparent rounded-tl-full translate-x-4 translate-y-4 opacity-50 group-hover:opacity-80 transition-all duration-700 z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
