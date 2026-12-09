import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Contact from './Contact';
import Projects from './Projects';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';

export default function Home2({ activePage, setActivePage }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <section className="relative min-h-screen w-full flex flex-col justify-between items-center px-6 pt-28 pb-12 md:pt-36 md:pb-16 transition-colors duration-300 overflow-hidden select-none bg-transparent">
        
        {/* BACKGROUND FLOATING DECORATIONS */}
        
        {/* Floating Pink Sticky Note (Left Side) */}
        <motion.div
          className="absolute top-[22%] left-[4%] md:left-[10%] z-0 select-none pointer-events-none hidden sm:block"
          animate={{
            y: [0, -12, 0],
            rotate: [-6, -4, -6]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-[145px] h-[145px] bg-[#fbcfe8]/40 dark:bg-[#3b1c2b]/35 border border-pink-300/40 dark:border-pink-900/35 p-4 rounded shadow-[0_8px_20px_rgba(244,63,94,0.06)] relative flex flex-col justify-between transform -rotate-6">
            {/* Tape Sticky graphic */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-pink-100/30 dark:bg-pink-900/20 border-l border-dashed border-pink-300/20 transform rotate-2 pointer-events-none" />
            <p className="font-handwritten text-[#ce5670] dark:text-[#f472b6] text-[17px] font-bold leading-tight">
              hello!<br/>welcome to my space ✦
            </p>
            <span className="font-signature text-xl text-[#ce5670]/60 dark:text-[#f472b6]/60 text-right">
              shreya
            </span>
          </div>
        </motion.div>

        {/* Floating Sketchy Pencil (Right Side) */}
        <motion.div
          className="absolute bottom-[24%] right-[6%] md:right-[12%] z-0 select-none pointer-events-none hidden sm:block"
          animate={{
            y: [0, 12, 0],
            rotate: [20, 16, 20]
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          {/* Sketchy Pencil Illustration */}
          <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-[#ce5670] fill-none stroke-[2.2] stroke-linecap-round stroke-linejoin-round transform rotate-[18deg]">
            {/* Eraser End */}
            <path d="M 22 28 L 28 22 M 25 31 L 31 25" />
            <path d="M 22 28 L 25 31 C 26.5 32.5 29.5 32.5 31 31 L 34 28 L 28 22 Z" fill="#fbcfe8" opacity="0.65" />
            {/* Wood Connection */}
            <path d="M 34 28 L 68 62 M 28 22 L 62 56" />
            {/* Wood Tip Line */}
            <path d="M 68 62 L 62 56 M 68 62 L 76 70 L 62 56" />
            {/* Pencil Tip / Lead */}
            <path d="M 76 70 L 86 80 L 80 74 Z" fill="#ce5670" />
            <path d="M 83 77 L 86 80 L 80 74" className="stroke-[#ce5670]" strokeWidth="3" />
          </svg>
        </motion.div>

        {/* STICKERS / TAGS COLLAGE WRAPPER */}
        {isMobile ? (
          /* MOBILE LAYOUT: Clean stacked cards designed for touch screens, with no scroll conflicts */
          <div className="flex-1 w-full max-w-sm flex flex-col justify-center items-center gap-6 relative z-10 my-auto px-4">
            
            {/* Tag 1: Dusty Rose */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#ce5670] text-white px-6 py-6 pr-12 rounded-2xl shadow-[0_8px_20px_rgba(206,86,112,0.15)] relative text-center select-none"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)'
              }}
            >
              {/* Simplified Hole & String */}
              <div className="absolute top-3 left-3 w-3 h-3 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#fafafa] dark:bg-[#0a0a0a] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.6)] z-10" />
                <svg
                  viewBox="0 0 100 100"
                  className="absolute w-12 h-12 overflow-visible pointer-events-none text-neutral-300 dark:text-neutral-600 z-20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M -20,-20 C -10,-10 10,10 50,50" />
                  <path d="M 50,50 C 45,45 45,55 50,50 C 55,45 55,55 50,50" strokeWidth="4" />
                </svg>
              </div>

              <h1 className="font-sans text-lg xs:text-xl font-bold tracking-tight whitespace-normal">
                I'm Shreya, a Software Engineer
              </h1>

              <div
                className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-br from-[#f8a8b8] to-[#d6607a] rounded-tl-[4px] shadow-[-1px_-1px_3px_rgba(0,0,0,0.15)] pointer-events-none"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 0)'
                }}
              />
            </motion.div>

            {/* Tag 2: White/Grey ("builder") */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-100/50 dark:border-neutral-800/80 text-[#ce5670] px-6 py-5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.5)] relative text-center select-none"
            >
              <h2 className="font-sans text-lg xs:text-xl font-bold tracking-tight lowercase">
                builder
              </h2>

              {/* Simplified Paperclip */}
              <svg
                viewBox="0 0 50 100"
                className="absolute -right-2 -top-4 w-7 h-14 text-[#ce5670] transform rotate-[-28deg] origin-center z-30 filter drop-shadow-[1px_2px_1px_rgba(0,0,0,0.25)] pointer-events-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <path d="M 20 62 L 20 30 A 5 5 0 0 1 30 30 L 30 62 A 10 10 0 0 1 10 62 L 10 20 A 15 15 0 0 1 40 20 L 40 52 A 7.5 7.5 0 0 1 25 52" />
              </svg>
            </motion.div>

            {/* Tag 3: Beige-Cream ("love creating web") */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#fafafa] dark:bg-[#0a0a0a] text-[#ce5670] dark:text-[#fafafa] px-6 py-5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.5)] relative text-center select-none"
            >
              <h2 className="font-sans text-lg xs:text-xl font-bold tracking-tight lowercase">
                love creating web
              </h2>

              {/* Simplified Pushpin */}
              <svg
                viewBox="0 0 100 100"
                className="absolute -right-2 -top-4 w-8 h-8 transform rotate-[12deg] z-40 filter drop-shadow-[1px_2px_1px_rgba(0,0,0,0.25)] pointer-events-none"
              >
                <line x1="33" y1="67" x2="16" y2="84" stroke="black" strokeWidth="4" strokeLinecap="round" opacity="0.2" />
                <line x1="35" y1="65" x2="18" y2="82" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 32 68 L 68 32 C 70 30 74 34 72 36 L 36 72 C 34 74 30 70 32 68 Z" fill="#b53c56" />
                <path d="M 38 60 L 60 40 C 65 35 75 45 70 50 L 50 70 C 45 75 33 65 38 60 Z" fill="#ce5670" stroke="#b53c56" strokeWidth="1.5" />
                <circle cx="56" cy="44" r="8" fill="#e98098" />
                <circle cx="54" cy="42" r="2.5" fill="#ffffff" opacity="0.6" />
              </svg>
            </motion.div>

          </div>
        ) : (
          /* DESKTOP LAYOUT: Stickers Collage with interactive dragging and hovering */
          <div className="flex-1 w-full max-w-5xl flex flex-col justify-center items-center gap-2 md:gap-4 relative z-10 my-auto -translate-x-2 md:-translate-x-10">

            {/* Tag 1: Dusty Rose ("i'm shreya, a software engineer") */}
            <motion.div
              className="w-full flex justify-center md:justify-start pl-0 md:pl-[1%] z-20"
              initial={{ opacity: 0, y: 60, scale: 0.95, rotate: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0], // subtle vertical float
                rotate: [3, 4.2, 3] // subtle rotational sway
              }}
              transition={{
                opacity: { type: "spring", stiffness: 70, damping: 14, delay: 0.15 },
                scale: { type: "spring", stiffness: 70, damping: 14, delay: 0.15 },
                y: {
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                  delay: 0.85
                },
                rotate: {
                  repeat: Infinity,
                  duration: 5.5,
                  ease: "easeInOut",
                  delay: 0.85
                }
              }}
            >
              {/* Draggable Spring-snap Inner Card */}
              <motion.div
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.68}
                dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
                whileHover={{
                  rotate: 1,
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(206,86,112,0.25)"
                }}
                whileDrag={{
                  scale: 1.08,
                  zIndex: 50,
                  cursor: "grabbing"
                }}
                className="bg-[#ce5670] text-white px-5 py-3.5 xs:px-8 xs:py-5 md:px-14 md:py-8 pr-12 xs:pr-16 md:pr-24 rounded-2xl md:rounded-[28px] shadow-[0_12px_28px_rgba(206,86,112,0.18)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.5)] relative inline-block cursor-grab active:cursor-grabbing select-none"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)'
                }}
              >
                {/* Paper Punchhole & Thread Container */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 w-3.5 h-3.5 md:w-4 md:h-4 flex items-center justify-center">
                  {/* The Hole */}
                  <div className="w-full h-full rounded-full bg-[#fafafa] dark:bg-[#0a0a0a] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.6)] transition-colors duration-300 z-10" />

                  {/* Thread line going through */}
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute w-24 h-24 md:w-36 md:h-36 overflow-visible pointer-events-none text-neutral-300 dark:text-neutral-600 z-20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    {/* Curve entering the hole from top-left */}
                    <path d="M -60,-60 C -30,-40 10,-10 50,50" />
                    {/* Loop/knot at the hole center */}
                    <path d="M 50,50 C 42,42 42,58 50,50 C 58,42 58,58 50,50" strokeWidth="3.2" />
                    {/* Draping line hanging down from the hole */}
                    <path d="M 50,50 C 55,65 60,95 55,130" strokeDasharray="3 3" />
                  </svg>
                </div>
                
                <h1 className="font-sans text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.4rem] font-bold tracking-tight whitespace-normal sm:whitespace-nowrap">
                  I'm Shreya, a Software Engineer
                </h1>
                
                <div
                  className="absolute bottom-0 right-0 w-7 h-7 bg-gradient-to-br from-[#f8a8b8] to-[#d6607a] rounded-tl-[6px] shadow-[-2px_-2px_5px_rgba(0,0,0,0.15)] pointer-events-none"
                  style={{
                    clipPath: 'polygon(0 0, 0 100%, 100% 0)'
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Tag 2: White ("builder") */}
            <motion.div
              className="w-full flex justify-center md:justify-start pl-[4%] md:pl-[8%] -mt-2 sm:-mt-4 md:-mt-6 z-10"
              initial={{ opacity: 0, y: 60, scale: 0.95, rotate: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, 8, 0], // subtle float
                rotate: [-4, -2.5, -4] // subtle sway
              }}
              transition={{
                opacity: { type: "spring", stiffness: 70, damping: 14, delay: 0.3 },
                scale: { type: "spring", stiffness: 70, damping: 14, delay: 0.3 },
                y: {
                  repeat: Infinity,
                  duration: 5.0,
                  ease: "easeInOut",
                  delay: 1.0
                },
                rotate: {
                  repeat: Infinity,
                  duration: 5.0,
                  ease: "easeInOut",
                  delay: 1.0
                }
              }}
            >
              {/* Draggable Spring-snap Inner Card */}
              <motion.div
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.68}
                dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
                whileHover={{
                  rotate: -2,
                  scale: 1.04,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
                }}
                whileDrag={{
                  scale: 1.08,
                  zIndex: 50,
                  cursor: "grabbing"
                }}
                className="bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-100/50 dark:border-neutral-800/80 text-[#ce5670] px-5 py-3.5 xs:px-8 xs:py-5 md:px-14 md:py-8 rounded-2xl md:rounded-[28px] shadow-[0_12px_28px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.6)] relative inline-block cursor-grab active:cursor-grabbing transition-colors duration-300 select-none"
              >
                <h2 className="font-sans text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.4rem] font-bold tracking-tight lowercase whitespace-nowrap">
                  builder
                </h2>

                {/* Overlapping Paperclip SVG */}
                <svg
                  viewBox="0 0 50 100"
                  className="absolute -right-3 -top-6 w-8 h-16 sm:w-10 sm:h-20 text-[#ce5670] transform rotate-[-28deg] origin-center z-30 filter drop-shadow-[2px_4px_3px_rgba(0,0,0,0.3)] pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                >
                  <path d="M 20 62 L 20 30 A 5 5 0 0 1 30 30 L 30 62 A 10 10 0 0 1 10 62 L 10 20 A 15 15 0 0 1 40 20 L 40 52 A 7.5 7.5 0 0 1 25 52" />
                </svg>
              </motion.div>
            </motion.div>

            {/* Tag 3: Beige-Cream ("love creating web") */}
            <motion.div
              className="w-full flex justify-center md:justify-start pl-[8%] md:pl-[15%] -mt-3 sm:-mt-5 md:-mt-8 z-30"
              initial={{ opacity: 0, y: 60, scale: 0.95, rotate: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -6, 0], // subtle float
                rotate: [-2, -0.8, -2] // subtle sway
              }}
              transition={{
                opacity: { type: "spring", stiffness: 70, damping: 14, delay: 0.45 },
                scale: { type: "spring", stiffness: 70, damping: 14, delay: 0.45 },
                y: {
                  repeat: Infinity,
                  duration: 5.8,
                  ease: "easeInOut",
                  delay: 1.15
                },
                rotate: {
                  repeat: Infinity,
                  duration: 5.8,
                  ease: "easeInOut",
                  delay: 1.15
                }
              }}
            >
              {/* Draggable Spring-snap Inner Card */}
              <motion.div
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.68}
                dragTransition={{ bounceStiffness: 220, bounceDamping: 16 }}
                whileHover={{
                  rotate: 0,
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.18)"
                }}
                whileDrag={{
                  scale: 1.08,
                  zIndex: 50,
                  cursor: "grabbing"
                }}
                className="bg-[#fafafa] dark:bg-[#0a0a0a] text-[#ce5670] dark:text-[#fafafa] px-5 py-3.5 xs:px-8 xs:py-5 md:px-14 md:py-8 rounded-2xl md:rounded-[28px] shadow-[0_12px_28px_rgba(0,0,0,0.12)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.6)] relative inline-block cursor-grab active:cursor-grabbing transition-colors duration-300 select-none"
              >
                <h2 className="font-sans text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[4.4rem] font-bold tracking-tight lowercase whitespace-nowrap">
                  love creating web
                </h2>

                {/* Overlapping Pushpin SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="absolute -right-3 -top-5 w-10 h-10 sm:w-12 sm:h-12 transform rotate-[12deg] z-40 filter drop-shadow-[2px_3px_2px_rgba(0,0,0,0.35)] pointer-events-none"
                >
                  {/* Pushpin Needle shadow */}
                  <line x1="33" y1="67" x2="16" y2="84" stroke="black" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
                  {/* Pushpin Metal Needle */}
                  <line x1="35" y1="65" x2="18" y2="82" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                  {/* Pushpin Flange */}
                  <path d="M 32 68 L 68 32 C 70 30 74 34 72 36 L 36 72 C 34 74 30 70 32 68 Z" fill="#b53c56" />
                  {/* Main Body */}
                  <path d="M 38 60 L 60 40 C 65 35 75 45 70 50 L 50 70 C 45 75 33 65 38 60 Z" fill="#ce5670" stroke="#b53c56" strokeWidth="1.5" />
                  {/* Head Button */}
                  <circle cx="56" cy="44" r="8" fill="#e98098" />
                  <circle cx="54" cy="42" r="2.5" fill="#ffffff" opacity="0.6" />
                </svg>
              </motion.div>
            </motion.div>

          </div>
        )}

        {/* HERO AVAILABILITY */}
        <motion.div
          className="w-full max-w-5xl flex items-center justify-start mt-10 md:mt-14 z-10"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Open to Software Engineer roles
          </div>
        </motion.div>

        {/* SUB-BAR DETAILS */}
        <motion.div
          className="w-full max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 md:mt-16 z-10 text-[11px] sm:text-xs font-bold tracking-widest text-neutral-500 dark:text-neutral-400 font-sans uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <span className="flex items-center gap-2 select-text">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ce5670]" />
            BASED IN PUNE, INDIA
          </span>
          <span className="select-text">
            {"CREATE > CONSUME"}
          </span>
        </motion.div>

      </section>
      <Experience isSection={true} />
      <Skills />
      <Education />
      <Projects limit={2} isSection={true} setActivePage={setActivePage} />
      <div className="w-full flex justify-center pb-16 -mt-12 sm:-mt-20 z-10 relative">
        <button
          onClick={() => setActivePage && setActivePage('projects')}
          className="px-8 py-3.5 rounded-full border border-neutral-200/60 dark:border-white/10 bg-[#fafafa]/60 dark:bg-[#0a0a0a]/60 backdrop-blur-md hover:bg-[#fafafa]/80 dark:hover:bg-[#0a0a0a]/80 text-neutral-800 dark:text-white font-sans text-sm sm:text-base font-bold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-2 group"
        >
          View All Projects 
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
      <Contact activePage={activePage} setActivePage={setActivePage} />
    </>
  );
}
