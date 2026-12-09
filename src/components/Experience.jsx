import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { iconMap, brandColors } from './Skills';
import { useRef, useState, useEffect } from 'react';

// Helper to convert hex to RGB string
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "206, 86, 112";
};

function ExperienceSkillBadge({ skill }) {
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
      className="relative px-3 py-1 rounded-full text-xs font-semibold bg-[#fafafa] dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-300 border border-neutral-200/40 dark:border-white/5 select-none flex items-center gap-1.5 cursor-pointer overflow-visible will-change-transform"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      animate={{
        scale: isHovered ? 1.08 : 1,
        y: isHovered ? -1.5 : 0,
        borderColor: isHovered ? `rgba(${rgbColor}, 0.4)` : "rgba(229, 229, 229, 0.4)",
        backgroundColor: isHovered ? `rgba(${rgbColor}, 0.1)` : "",
        color: isHovered ? (brandColor === "#ffffff" ? "#8a8a8a" : brandColor) : "",
        boxShadow: isHovered 
          ? `0 4px 12px -3px rgba(${rgbColor}, 0.2), 0 0 8px -2px rgba(${rgbColor}, 0.15)` 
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
          className="text-xs shrink-0 flex items-center justify-center"
          animate={isHovered ? { rotate: [0, -12, 12, -12, 12, 0], scale: 1.2 } : { rotate: 0, scale: 1 }}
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

const experiences = [
  {
    id: 1,
    company: "Novius Technologies India Pvt Ltd",
    role: "Software Engineer",
    duration: "Dec '25 - Present",
    location: "Pune, India",
    dotColor: "bg-emerald-500",
    colorTheme: "#10b981",
    points: [
      "Engineer and ship **end-to-end production features** using **React.js, Node.js, Express.js, and SQL**.",
      "Design and optimize **RESTful APIs and SQL Stored Procedures (SPs)** to streamline complex database queries.",
      "Build interactive **real-time analytical dashboards and dynamic graphs** with **Plotly** and **Three.js**.",
      "Implement low-latency **live updates and event-driven workflows** using **Socket.io**."
    ],
    skills: ["React.js", "Node.js", "Express.js", "SQL", "Firebase", "Plotly", "Three.js", "Socket.io"]
  },
  {
    id: 2,
    company: "Brainchain MPI People Ltd",
    role: "Junior Developer",
    duration: "Feb '25 - Oct '25",
    location: "Pune, India",
    dotColor: "bg-violet-500",
    colorTheme: "#8b5cf6",
    points: [
      "Developed **reusable React.js UI modules** and responsive layouts for client-facing web applications.",
      "Integrated **Node.js / Express.js REST APIs** with structured error handling and state management.",
      "Resolved production bugs and **optimized frontend rendering** to improve page responsiveness.",
      "Collaborated in **agile sprints and peer code reviews** to maintain clean, modular codebases."
    ],
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "MongoDB", "Git", "GitHub"]
  },
  {
    id: 3,
    company: "Techonsy",
    role: "Software Intern",
    duration: "Oct '24 - Dec '24",
    location: "Pune, India",
    dotColor: "bg-blue-450",
    colorTheme: "#60a5fa",
    points: [
      "Built **responsive frontend interfaces** and interactive components using **React.js**.",
      "Connected UI views to **backend Express.js endpoints** and handled client-side form validation.",
      "Supported feature delivery in an **agile team** using **Git and GitHub** branch workflows."
    ],
    skills: ["React.js", "JavaScript", "Node.js", "Express.js", "Git", "GitHub"]
  }
];

const CompanyLogo = ({ company }) => {
  const lower = company.toLowerCase();
  const isNovius = lower.includes("novius");
  const isBrainchain = lower.includes("brainchain");
  const isTechonsy = lower.includes("techonsy") || lower.includes("teconsy");
  
  const gradient = isNovius 
    ? "from-[#ce5670] to-[#b53c56]" 
    : isBrainchain
      ? "from-violet-500 to-purple-600"
      : isTechonsy 
        ? "from-blue-400 to-indigo-600" 
        : "from-neutral-400 to-neutral-600";
      
  const letter = company.charAt(0).toUpperCase();
  
  return (
    <div className="w-12 h-12 flex items-center justify-center shrink-0 border border-dashed border-neutral-300 dark:border-neutral-700 p-[3px] rounded-lg bg-[#fafafa] dark:bg-[#0a0a0a] select-none">
      <div className={`w-full h-full rounded bg-gradient-to-br ${gradient} p-[1.5px] flex items-center justify-center`}>
        <div className="w-full h-full bg-[#0a0a0a] rounded-[3px] flex items-center justify-center">
          <span className="font-sans font-extrabold text-white text-lg tracking-tight">
            {letter}
          </span>
        </div>
      </div>
    </div>
  );
};

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-neutral-400 dark:text-neutral-500 shrink-0">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const renderPointText = (text) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-bold text-neutral-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

const ExperienceCard = ({ exp, isMobileCard = false }) => (
  <div className={`w-full rounded-3xl border border-neutral-200/70 dark:border-white/5 bg-[#fafafa]/95 dark:bg-[#0a0a0a]/95 shadow-[0_15px_35px_rgba(0,0,0,0.03)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.35)] backdrop-blur-md text-left flex flex-col justify-between transition-all duration-500 ${
    isMobileCard 
      ? 'p-5 xs:p-6 min-h-0' 
      : 'p-8 sm:p-12 min-h-[350px] sm:min-h-[440px]'
  } ${
    !isMobileCard
      ? exp.id === 1
        ? 'hover:shadow-[0_20px_50px_rgba(16,185,129,0.08)] hover:border-emerald-500/25 dark:hover:border-emerald-500/20'
        : 'hover:shadow-[0_20px_50px_rgba(96,165,250,0.08)] hover:border-blue-400/25 dark:hover:border-blue-400/20'
      : ''
  }`}>
    <div className="flex flex-col flex-1">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-neutral-100 dark:border-white/5 ${
        isMobileCard ? 'pb-4' : 'pb-6'
      }`}>
        <div className="flex items-center gap-4">
          <CompanyLogo company={exp.company} />
          <div>
            <h3 className="font-sans text-[1.15rem] sm:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
              {exp.role}
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5">
              <span className="font-sans text-xs sm:text-sm font-semibold text-neutral-500 dark:text-neutral-400">
                {exp.company}
              </span>
              <span className="text-neutral-300 dark:text-neutral-700 text-xs hidden sm:inline">•</span>
              <div className="flex items-center gap-1">
                <LocationIcon />
                <span className="font-sans text-xs text-neutral-400 dark:text-neutral-500 font-medium">
                  {exp.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center sm:self-start shrink-0 md:hidden">
          <span className={`px-3.5 py-1.5 rounded-full border font-sans text-xs font-bold shadow-sm inline-block select-none ${
            exp.id === 1
              ? 'border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
              : 'border-blue-200 dark:border-blue-800/40 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400'
          }`}>
            {exp.duration}
          </span>
        </div>
      </div>

      {/* Bullet Points */}
      <ul className={`list-disc pl-5 space-y-2 sm:space-y-3 text-neutral-600 dark:text-neutral-300 text-xs xs:text-sm sm:text-base font-normal leading-relaxed select-text flex-1 ${
        isMobileCard ? 'mt-4' : 'mt-6 sm:mt-8'
      }`}>
        {exp.points.map((point, idx) => (
          <li key={idx} className="marker:text-neutral-300 dark:marker:text-neutral-700 pl-1">
            {renderPointText(point)}
          </li>
        ))}
      </ul>

      {/* Skills / Technologies Used */}
      {exp.skills && (
        <div className="flex flex-wrap gap-2 mt-6 border-t border-neutral-100 dark:border-white/5 pt-4">
          {exp.skills.map((skill, idx) => (
            <ExperienceSkillBadge key={idx} skill={skill} />
          ))}
        </div>
      )}
    </div>
  </div>
);

// Pulsing Radar Dot Component
function PulsingRadarNode({ themeColor }) {
  return (
    <div className="relative flex items-center justify-center w-8 h-8 pointer-events-none select-none">
      {/* Central Solid Dot */}
      <div 
        className="w-3.5 h-3.5 rounded-full border-2 border-[#fafafa] dark:border-[#0a0a0a] shadow-md z-10" 
        style={{ backgroundColor: themeColor }}
      />
      {/* Outer Pulse Rings */}
      <div 
        className="absolute w-6 h-6 rounded-full opacity-65 animate-ping"
        style={{ border: `1.5px solid ${themeColor}`, backgroundColor: `${themeColor}22` }}
      />
      <div 
        className="absolute w-10 h-10 rounded-full opacity-35 animate-pulse"
        style={{ border: `1px solid ${themeColor}`, backgroundColor: `${themeColor}09` }}
      />
    </div>
  );
}

export default function Experience({ isSection = false }) {
  const containerRef = useRef(null);
  const gridRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 1000, height: 600 });
  const [isMobile, setIsMobile] = useState(false);
  const [selectedId, setSelectedId] = useState(experiences[0].id);
  const activeExp = experiences.find((e) => e.id === selectedId) || experiences[0];

  // Framer Motion Scroll Progress Binding for Back-to-Front Reveal
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 92%", "start 32%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001
  });

  const sectionScale = useTransform(smoothProgress, [0, 1], [0.88, 1]);
  const sectionOpacity = useTransform(smoothProgress, [0, 1], [0.15, 1]);
  const sectionY = useTransform(smoothProgress, [0, 1], [48, 0]);

  // Track Layout Sizes for Precise S-Curve Mathematics
  useEffect(() => {
    const handleResize = () => {
      if (gridRef.current) {
        setDimensions({
          width: gridRef.current.offsetWidth,
          height: gridRef.current.offsetHeight
        });
      }
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    
    // Tiny delay for DOM rendering settles
    const timer = setTimeout(handleResize, 150);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // Calculate Curve Coordinates: Connect top of Novius connector (25% X) to bottom of Teconsy connector (75% X)
  const x1 = dimensions.width * 0.25;
  const y1 = 20;
  const x2 = dimensions.width * 0.75;
  const y2 = dimensions.height - 20;
  
  // Cubic bezier points for a beautiful responsive S-Curve
  const sCurvePath = `M ${x1} ${y1} C ${x1} ${(y1 + y2) * 0.45}, ${x2} ${(y1 + y2) * 0.55}, ${x2} ${y2}`;
  
  // Vertical straight path for stacked mobile view (X matches left margin of cards)
  const verticalMobilePath = `M 24 ${y1} L 24 ${dimensions.height - 10}`;

  return (
    <section
      id="experience"
      ref={containerRef}
      className={`relative w-full text-neutral-800 dark:text-[#fafafa] transition-colors duration-300 bg-transparent flex flex-col items-center select-none ${
        isSection ? 'py-10 sm:py-20 md:py-32' : 'min-h-screen pt-20 sm:pt-32 md:pt-40 pb-16 sm:pb-24'
      }`}
    >
      {/* Background soft glows */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] rounded-full bg-[#10b981]/5 filter blur-[100px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 filter blur-[100px]" />
      </div>

      <div className="max-w-[1100px] w-full px-6 md:px-12 z-10 relative flex flex-col items-center">

        {/* Centered Header Section */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16 w-full">
          <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 font-sans text-xs sm:text-sm font-bold tracking-widest uppercase mb-4">
            <span className="text-blue-500 text-sm select-none">✦</span>
            <span>EXPERIENCE</span>
          </div>

          <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-5 leading-none">
            The journey so far
          </h2>

          <p className="font-sans text-sm sm:text-base md:text-lg text-neutral-500 dark:text-neutral-450 max-w-2xl leading-relaxed font-light">
            From frontend internships to engineering real-world production systems — two roles, and counting.
          </p>
        </div>

        {/* Outer relative grid container with back-to-front scroll reveal */}
        <motion.div
          ref={gridRef}
          className="w-full relative mt-6"
          style={{ scale: sectionScale, opacity: sectionOpacity, y: sectionY }}
        >
          
          {/* Responsive Self-Drawing SVG Timeline Path */}
          {!isMobile && (
            <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="timeline-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#60a5fa" />
                  </linearGradient>
                </defs>
                
                {/* Background Faint Dashed Path */}
                <path
                  d={sCurvePath}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeDasharray="4 6"
                  className="text-neutral-300/45 dark:text-neutral-800/40"
                />

                {/* Glowing Interactive Scroll-Drawing Path */}
                <motion.path
                  d={sCurvePath}
                  fill="none"
                  stroke="url(#timeline-gradient)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]"
                  style={{ pathLength: smoothProgress }}
                />
              </svg>
            </div>
          )}

          {/* Desktop Layout: Interactive Split-Tab Format */}
          <div className="hidden md:grid grid-cols-12 gap-8 w-full relative z-10 items-start">
            {/* Left Column: Role Selector Tabs */}
            <div className="col-span-4 flex flex-col gap-3">
              {experiences.map((exp) => {
                const isActive = exp.id === selectedId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedId(exp.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-4 ${
                      isActive
                        ? 'bg-[#fafafa] dark:bg-neutral-900/90 border-[#ce5670]/40 shadow-[0_10px_30px_rgba(206,86,112,0.08)]'
                        : 'bg-[#fafafa]/40 dark:bg-[#0a0a0a]/40 border-neutral-200/50 dark:border-white/5 hover:border-neutral-300 dark:hover:border-white/15 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <CompanyLogo company={exp.company} />
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-sm font-bold text-neutral-900 dark:text-white truncate">
                        {exp.role}
                      </p>
                      <p className="font-sans text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                        {exp.company}
                      </p>
                      <span className="inline-block mt-1.5 font-mono text-[11px] font-semibold text-[#ce5670] dark:text-[#f8a8b8]">
                        {exp.duration}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Experience Details */}
            <div className="col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExp.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ExperienceCard exp={activeExp} isMobileCard={true} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Layout: Vertical Accordion (details appear directly below selected job) */}
          <div className="flex flex-col gap-3 w-full md:hidden relative z-10">
            {experiences.map((exp) => {
              const isActive = exp.id === selectedId;
              return (
                <div key={exp.id} className="flex flex-col gap-2.5 w-full">
                  <button
                    type="button"
                    onClick={() => setSelectedId(isActive ? null : exp.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-3.5 ${
                      isActive
                        ? 'bg-[#fafafa] dark:bg-neutral-900/90 border-[#ce5670]/40 shadow-[0_8px_24px_rgba(206,86,112,0.08)]'
                        : 'bg-[#fafafa]/40 dark:bg-[#0a0a0a]/40 border-neutral-200/50 dark:border-white/5 opacity-75'
                    }`}
                  >
                    <CompanyLogo company={exp.company} />
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-sm font-bold text-neutral-900 dark:text-white truncate">
                        {exp.role}
                      </p>
                      <p className="font-sans text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-[#ce5670] dark:text-[#f8a8b8] shrink-0">
                      {exp.duration}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ExperienceCard exp={exp} isMobileCard={true} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
