import { useEffect, useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { iconMap, brandColors } from './Skills';
import hotelBookingImg from '../assests/hotelBooking.png';
import netflixCloneImg from '../assests/netflix-clone.png';
import foodFrontendImg from '../assests/food-frontend.png';

const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "206, 86, 112";
};

function ProjectSkillBadge({ skill, variants }) {
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState([]);
  const badgeRef = useRef(null);

  const brandColor = brandColors[skill] || "#ce5670";
  const rgbColor = hexToRgb(brandColor);

  const handleClick = (e) => {
    if (!badgeRef.current) return;
    const rect = badgeRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const newParticles = Array.from({ length: 6 }).map(() => ({
      id: Math.random(),
      x: clickX,
      y: clickY,
      angle: Math.random() * 360,
      distance: 25 + Math.random() * 25,
      size: 2.5 + Math.random() * 3.5
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 850);
  };

  return (
    <motion.span
      ref={badgeRef}
      variants={variants}
      className="relative px-2.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-xs font-mono rounded-lg border border-white/10 bg-white/5 text-neutral-300 font-medium flex items-center gap-1.5 cursor-pointer select-none overflow-visible will-change-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      animate={{
        scale: isHovered ? 1.08 : 1,
        y: isHovered ? -1.5 : 0,
        borderColor: isHovered ? `rgba(${rgbColor}, 0.5)` : "rgba(255, 255, 255, 0.1)",
        backgroundColor: isHovered ? `rgba(${rgbColor}, 0.12)` : "rgba(255, 255, 255, 0.05)",
        color: isHovered ? "#ffffff" : "rgb(209, 213, 219)",
        boxShadow: isHovered
          ? `0 4px 12px -3px rgba(${rgbColor}, 0.3), 0 0 8px -2px rgba(${rgbColor}, 0.2)`
          : "none"
      }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
    >
      {/* Particle Burst Overlay */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full pointer-events-none z-50"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: brandColor,
            boxShadow: `0 0 6px ${brandColor}`,
          }}
          initial={{ scale: 1, x: 0, y: 0, opacity: 1 }}
          animate={{
            x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
            y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
            scale: 0,
            opacity: 0
          }}
          transition={{ duration: 0.7, ease: [0.1, 0.8, 0.3, 1] }}
        />
      ))}

      {iconMap[skill] && (
        <motion.span
          className="text-[10px] sm:text-xs shrink-0 flex items-center justify-center"
          animate={isHovered ? { rotate: [0, -12, 12, -12, 12, 0], scale: 1.25 } : { rotate: 0, scale: 1 }}
          transition={{
            rotate: { duration: 0.4, ease: "easeInOut" },
            scale: { type: "spring", stiffness: 300, damping: 12 }
          }}
        >
          {iconMap[skill]}
        </motion.span>
      )}
      <span>{skill}</span>
    </motion.span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 12, opacity: 0, scale: 0.92 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 240,
      damping: 18
    }
  }
};

const allProjects = [
  {
    id: 1,
    title: "Cravely - Delivery AI App",
    description: "An AI-powered full-stack MERN food delivery platform featuring an intelligent Gemini API chatbot for natural-language ordering, personalized dish recommendations, real-time order tracking, and secure Stripe and Razorpay payments.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Stripe", "Razorpay", "Tailwind CSS"],
    github: "https://github.com/NVS-Shreya-Mhaisne/FoodFrontend",
    live: "https://food-frontend-woad.vercel.app/",
    image: foodFrontendImg,
  },
  {
    id: 2,
    title: "Hotel Booking Clerk Application",
    description: "A comprehensive hotel booking platform featuring a secure authentication system via Clerk, role-based access control for different user types, and a fully responsive frontend designed with reusable React components.",
    skills: ["React.js", "Clerk Auth", "Tailwind CSS", "REST API", "Responsive Design"],
    github: "https://github.com/NVS-Shreya-Mhaisne/Hotel-Booking",
    live: "https://hotel-booking-dusky-alpha.vercel.app/",
    image: hotelBookingImg,
  },
  {
    id: 3,
    title: "Netflix Clone",
    description: "A Netflix web application replica powered by the TMDB API to fetch, search, and categorize movies and TV shows dynamically. Features genre sliders, watch lists, and a responsive layout matching the signature streaming brand.",
    skills: ["React.js", "TMDB API", "Tailwind CSS", "Responsive Design"],
    github: "https://github.com/NVS-Shreya-Mhaisne/Netflix-Clone",
    live: "https://netflix-clone-fhdg.vercel.app",
    image: netflixCloneImg,
  },
];

export default function Projects({ limit, isSection = false, setActivePage }) {
  const displayProjects = useMemo(() => {
    return limit ? allProjects.slice(0, limit) : allProjects;
  }, [limit]);

  const containerRef = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [layoutMode, setLayoutMode] = useState('stack');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const effectiveLayoutMode = layoutMode;

  useEffect(() => {
    if (effectiveLayoutMode !== 'stack') return;

    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-card-wrapper');
      if (cards.length === 0) return;

      cards.forEach((card, index) => {
        gsap.set(card, {
          zIndex: 10 + index,
          y: index === 0 ? '0%' : '100%',
          opacity: index === 0 ? 1 : 0,
          pointerEvents: index === 0 ? 'auto' : 'none'
        });

        const cardInner = card.querySelector('.project-card');
        if (cardInner) {
          gsap.set(cardInner, {
            scale: 1,
            opacity: 1
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'projects-pin',
          trigger: containerRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * displayProjects.length}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const index = Math.min(
              Math.floor(progress * displayProjects.length),
              displayProjects.length - 1
            );
            setActiveCardIndex((prev) => (prev !== index ? index : prev));
          }
        }
      });

      displayProjects.forEach((_, index) => {
        if (index > 0) {
          const prevCardWrapper = `.card-index-${index - 1}`;
          const currentCardWrapper = `.card-index-${index}`;
          const labelName = `card-transition-${index}`;

          tl.addLabel(labelName);

          // Card Fanning Animation
          tl.to(prevCardWrapper + ' .project-card', {
            scale: 0.92,
            opacity: 0.4,
            duration: 1,
            ease: 'power1.inOut'
          }, labelName);

          tl.to(currentCardWrapper, {
            y: '0%',
            opacity: 1,
            duration: 1,
            ease: 'power1.inOut'
          }, labelName);

          tl.to(currentCardWrapper, {
            pointerEvents: 'auto',
            duration: 0.1,
            ease: 'none'
          }, labelName);

          tl.to(prevCardWrapper, {
            pointerEvents: 'none',
            duration: 0.1,
            ease: 'none'
          }, labelName);
        }
      });

      ScrollTrigger.refresh();
      const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 800);

      return () => clearTimeout(refreshTimer);
    }, containerRef);

    return () => {
      if (ctx) ctx.revert();
    };
  }, [displayProjects, effectiveLayoutMode]);

  return (
    <div className="w-full relative">
      <section
        id="projects"
        ref={containerRef}
        className={`relative w-full transition-all duration-500 text-white flex flex-col items-center select-none ${
          effectiveLayoutMode === 'stack'
            ? 'h-screen overflow-hidden justify-center'
            : `h-auto min-h-screen ${!isSection ? 'pt-32' : 'pt-14'} sm:pt-28 pb-10 sm:pb-16 px-4 overflow-y-auto justify-start`
        }`}
      >
        {!isSection && (
          <motion.button
            onClick={() => setActivePage && setActivePage('home')}
            className="fixed top-20 left-6 md:top-6 md:left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200/60 dark:border-white/10 bg-[#fafafa]/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md text-neutral-600 dark:text-neutral-300 font-sans text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-200 cursor-pointer"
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
        )}
        <div className="max-w-[1100px] w-full flex flex-col justify-start relative px-6 md:px-12 z-10">

          {/* Pinned Title Section */}
          <motion.div
            className="flex items-center gap-2 text-neutral-400 font-sans text-2xl md:text-3xl font-bold tracking-wide select-none mb-4 shrink-0"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span>{isSection ? 'Selected Works' : 'All Projects'}</span>
          </motion.div>

          {/* Layout Switcher Toggle */}
          {!isSection && (
            <div className="flex items-center gap-2 mb-6 self-start z-30">
              <button
                onClick={() => setLayoutMode('grid')}
                className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all duration-300 cursor-pointer ${
                  layoutMode === 'grid'
                    ? 'bg-[#ce5670] border-[#ce5670] text-white shadow-md'
                    : 'bg-white/5 border-neutral-200/20 dark:border-white/10 text-neutral-500 hover:text-[#ce5670]'
                }`}
              >
                Grid View
              </button>
              <button
                onClick={() => setLayoutMode('stack')}
                className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all duration-300 cursor-pointer ${
                  layoutMode === 'stack'
                    ? 'bg-[#ce5670] border-[#ce5670] text-white shadow-md'
                    : 'bg-white/5 border-neutral-200/20 dark:border-white/10 text-neutral-500 hover:text-[#ce5670]'
                }`}
              >
                Stacked View
              </button>
            </div>
          )}

          {effectiveLayoutMode === 'stack' ? (
            /* Absolute Cards Stacking Wrapper */
            <div className="w-full relative h-[50vh] sm:h-[58vh] lg:h-[64vh]">
              {displayProjects.map((project, index) => {
                const isActive = activeCardIndex === index;

                return (
                  <div
                    key={project.id}
                    className={`project-card-wrapper card-index-${index} ${index === 0 ? 'first-card' : ''}`}
                  >
                    {/* Visual Glassmorphic Project Card */}
                    <div
                      className={`project-card w-full h-full project-glass-card will-change-card rounded-[28px] md:rounded-[36px] pt-0 pb-6 px-6 sm:pt-0 sm:pb-8 sm:px-8 md:pt-0 md:pb-12 md:px-12 lg:pt-0 lg:pb-14 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10 border transition-all duration-500 relative overflow-hidden ${
                        isActive ? 'border-[#ce5670]/40 shadow-[0_20px_50px_rgba(206,86,112,0.06)]' : 'border-white/10'
                      }`}
                    >
                      {/* Viewport-triggered Holographic Light Sweep overlay */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/8 to-transparent -skew-x-12 pointer-events-none z-20"
                          initial={{ x: "-150%" }}
                          animate={{ x: "250%" }}
                          transition={{
                            duration: 1.8,
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatDelay: 5
                          }}
                        />
                      )}

                      {/* Left content block */}
                      <div className="flex-1 flex flex-col items-start text-left gap-3.5 sm:gap-5 z-10 w-full relative">
                        <span className="font-mono text-xs font-bold tracking-widest text-[#ce5670] uppercase">
                          / project {index + 1}
                        </span>

                        <h3 className="font-display text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-none">
                          {project.title}
                        </h3>

                        <p className="font-sans text-neutral-300 text-xs sm:text-base leading-relaxed max-w-xl font-light line-clamp-3 xs:line-clamp-4 lg:line-clamp-none">
                          {project.description}
                        </p>

                        {/* Tech Badges */}
                        <motion.div
                          className="flex flex-wrap gap-1.5 sm:gap-2"
                          variants={containerVariants}
                          initial="hidden"
                          animate={isActive ? "visible" : "hidden"}
                        >
                          {project.skills.map((skill) => (
                            <ProjectSkillBadge
                              key={skill}
                              skill={skill}
                              variants={itemVariants}
                            />
                          ))}
                        </motion.div>

                        {/* Call to Action Links */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2 sm:mt-4 w-full sm:w-auto">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-[#ce5670]/20 hover:border-[#ce5670]/50 text-white font-mono text-[10px] sm:text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_15px_rgba(206,86,112,0.3)] hover:-translate-y-0.5"
                          >
                            <span>GitHub</span>
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current">
                              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.867 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                          </a>

                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[#fafafa] text-neutral-950 hover:bg-[#ce5670] hover:text-white font-mono text-[10px] sm:text-sm font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(206,86,112,0.4)] hover:-translate-y-0.5"
                          >
                            <span>Live Demo</span>
                            <span className="text-[10px] sm:text-xs">↗</span>
                          </a>
                        </div>
                      </div>

                      {/* Right content block: Web Browser Mockup */}
                      <div className="w-full lg:w-[48%] aspect-[1.7/1] sm:aspect-[1.58/1] relative flex shrink-0 z-20 select-none">
                        <div className="w-full h-full bg-[#0a0a0a] border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col group select-none">
                          {/* Browser header bar */}
                          <div className="h-8 sm:h-9 bg-[#0a0a0a] border-b border-white/5 px-3 sm:px-4 flex items-center justify-between shrink-0">
                            {/* Window controls */}
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                              <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                              <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                            </div>

                            {/* Address bar */}
                            <div className="w-[60%] h-5 rounded bg-[#0a0a0a]/85 text-[8px] sm:text-[10px] text-white/35 flex items-center justify-center font-mono select-none overflow-hidden text-ellipsis whitespace-nowrap px-2">
                              {project.live ? project.live.replace("https://", "") : "project.local"}
                            </div>
                            
                            <div className="w-10" />
                          </div>

                          {/* Website screenshot with Hover-Scroll Scanner Effect */}
                          <div className="flex-1 w-full relative overflow-hidden bg-neutral-950">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="absolute top-0 left-0 w-full h-auto object-cover origin-top transition-transform duration-[3200ms] ease-in-out group-hover:translate-y-[-55%]"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/5 pointer-events-none" />

                            {/* Hint overlay in corner */}
                            <div className="absolute bottom-2.5 right-2.5 bg-black/60 border border-white/5 px-2 py-1 rounded text-[8px] font-mono text-neutral-400">
                              HOVER TO VIEW PREVIEW
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Scrapbook Grid View for All Projects */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl mt-4 pb-12">
              {displayProjects.map((project, index) => {
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 180, damping: 20, delay: index * 0.1 }}
                    whileHover={{ y: -6, scale: 1.01 }}
                    className="bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-[0_8px_30px_rgba(0,0,0,0.03)] dark:shadow-none min-h-[340px] overflow-hidden group select-none"
                  >
                    {/* Glass highlight effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#ce5670]/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

                    {/* Tape Sticky Graphic on Top */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-pink-100/40 dark:bg-pink-900/10 border-l border-dashed border-pink-300/20 transform rotate-1 pointer-events-none z-10 tape-effect" />

                    <div className="w-full h-full flex flex-col justify-between z-10 relative">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-[#ce5670] uppercase">
                          / project {index + 1}
                        </span>

                        <h3 className="font-display text-2xl font-black text-neutral-800 dark:text-white uppercase tracking-tight mt-2.5 mb-3 leading-tight">
                          {project.title}
                        </h3>

                        <p className="font-sans text-neutral-600 dark:text-neutral-300 text-[13px] leading-relaxed mb-5 font-light line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-0.5 text-[9px] font-mono rounded-md bg-neutral-100/80 dark:bg-neutral-800/50 border border-neutral-200/50 dark:border-neutral-700/30 text-neutral-600 dark:text-neutral-400 font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer CTA Links */}
                      <div className="flex items-center gap-3 mt-auto shrink-0 w-full z-20 pointer-events-auto">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 text-center rounded-xl border border-neutral-200 dark:border-neutral-800 hover:bg-[#ce5670]/10 hover:border-[#ce5670]/40 text-neutral-700 dark:text-neutral-300 font-mono text-[11px] font-bold transition-all duration-300 pointer-events-auto"
                        >
                          GitHub
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2 text-center rounded-xl bg-[#ce5670] hover:bg-[#b53c56] text-white font-mono text-[11px] font-bold shadow-sm transition-all duration-300 pointer-events-auto"
                        >
                          Live Demo ↗
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

        </div>

      </section>
    </div>
  );
}
