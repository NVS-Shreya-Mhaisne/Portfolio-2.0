import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

// Helper to convert hex to RGB string
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "206, 86, 112";
};

function EducationCard({ education }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const brandColor = "#ce5670";
  const rgbColor = hexToRgb(brandColor);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Max tilt angle of 10 degrees for a smooth, organic feel
    const maxTilt = 10;
    const rX = -((y - rect.height / 2) / (rect.height / 2)) * maxTilt;
    const rY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

    setTilt({ x: rX, y: rY });
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative flex flex-col gap-2.5 p-6 sm:p-8 rounded-3xl border border-neutral-200/60 dark:border-white/5 bg-white/45 dark:bg-[#121214]/50 backdrop-blur-md shadow-sm transition-all duration-350 hover:bg-white/85 dark:hover:bg-[#16161a]/70 cursor-pointer overflow-hidden select-none will-change-transform h-[250px] xs:h-[275px] sm:h-[300px] justify-between text-left"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: isHovered ? 1.04 : 1,
        y: isHovered ? -4 : 0,
        borderColor: isHovered ? `rgba(${rgbColor}, 0.35)` : "rgba(229, 229, 229, 0.6)",
        boxShadow: isHovered 
          ? `0 20px 40px -15px rgba(${rgbColor}, 0.2), 0 0 25px -5px rgba(${rgbColor}, 0.1)` 
          : "0 1px 3px 0 rgba(0, 0, 0, 0.05)"
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
    >
      {/* 3D Glossy Light Reflection Highlight */}
      {isHovered && (
        <div 
          className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(circle 140px at ${coords.x}px ${coords.y}px, rgba(${rgbColor}, 0.12), transparent 80%)`
          }}
        />
      )}

      {/* Main Card Content */}
      <div className="flex flex-col gap-3 relative z-10" style={{ transform: "translateZ(20px)" }}>
        <span className="font-sans text-xs sm:text-sm font-bold text-[#ce5670] dark:text-[#f8a8b8] flex items-center gap-1.5 select-none">
          {education.duration}
        </span>
        
        <h3 className="font-sans text-lg sm:text-xl font-extrabold text-neutral-900 dark:text-white leading-snug">
          {education.institution}
        </h3>
        
        <p className="font-sans text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-light">
          {education.degree} • {education.location}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-neutral-100 dark:border-white/5 pt-4 z-10 select-none" style={{ transform: "translateZ(10px)" }}>
        <span className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-500 font-semibold">
          Hover for stats
        </span>
        <span className="text-neutral-300 dark:text-neutral-600 font-sans text-xs">
          →
        </span>
      </div>

      {/* Premium Detailed Sci-fi Overlay (revealed on hover) */}
      <div 
        className="absolute inset-0 bg-neutral-950/98 dark:bg-neutral-950/98 text-white p-6 sm:p-8 flex flex-col justify-start gap-3 z-25 opacity-0 group-hover:opacity-100 transition-all duration-350 pointer-events-none select-none flex-1"
        style={{ transform: "translateZ(25px)" }}
      >
        {/* Academic Details Header */}
        <div className="flex flex-col gap-1.5 text-left">
          <h4 className="font-sans text-sm sm:text-base font-black uppercase tracking-tight text-white">
            {education.shortName}
          </h4>
        </div>

        {/* Diagnostic Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 my-0.5 text-left">
          <div className="flex flex-col">
            <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-500">grade / gpa</span>
            <span className="font-sans text-sm sm:text-base font-extrabold text-[#f8a8b8]">{education.gpa}</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-500">focus area</span>
            <span className="font-sans text-xs sm:text-sm font-semibold text-neutral-200">{education.focus}</span>
          </div>
        </div>

        {/* Bullet description list */}
        <div className="border-t border-white/10 pt-2 flex flex-col gap-1 text-left">
          <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-500 mb-0.5">key coursework</span>
          <div className="flex flex-wrap gap-1">
            {education.courses.map((course, idx) => (
              <span key={idx} className="font-mono text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  const educationList = [
    {
      duration: "2025 - 2027",
      institution: "Modern College of Arts, Science and Commerce",
      degree: "M.Sc. in Computer Applications",
      location: "Pune, India",
      shortName: "M.Sc. Computer Applications",
      status: "ACTIVE",
      gpa: "Pursuing",
      focus: "AI & Full-Stack",
      courses: ["AI", "Advanced DBMS", "Java EE", "Web Tech"]
    },
    {
      duration: "2022 - 2025",
      institution: "Modern College of Arts, Science and Commerce",
      degree: "B.Sc. in Computer Science",
      location: "Pune, India",
      shortName: "B.Sc. Computer Science",
      status: "COMPLETED",
      gpa: "8.0 CGPA",
      focus: "CS, DSA & Frontend",
      courses: ["OOPs & C++", "Data Structures", "Database Systems", "Software Eng."]
    }
  ];

  return (
    <section className="relative w-full py-8 sm:py-16 md:py-24 text-neutral-800 dark:text-[#fcfbfa] transition-colors duration-300 bg-transparent flex flex-col items-center select-none overflow-hidden">
      <div className="max-w-[1250px] w-full px-6 md:px-12 z-10 relative">
        
        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-8 md:gap-16 text-left">
          {/* Left Title Column */}
          <div className="w-full md:w-[28%] shrink-0">
            <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white leading-none">
              Education
            </h2>
          </div>

          {/* Right Content Column */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 w-full mt-2 md:mt-4">
            {educationList.map((education, idx) => (
              <EducationCard key={idx} education={education} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
