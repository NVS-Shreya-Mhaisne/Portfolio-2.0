/* eslint-disable react-refresh/only-export-components */
import { motion, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion';
import { 
  SiReact, 
  SiJavascript, 
  SiHtml5, 
  SiCss, 
  SiTailwindcss, 
  SiBootstrap, 
  SiVercel, 
  SiGit, 
  SiGithub, 
  SiExpress, 
  SiMongodb, 
  SiMysql, 
  SiPhp, 
  SiPostman, 
  SiAnthropic,
  SiNodedotjs,
  SiStripe,
  SiClerk,
  SiPython,
  SiFastapi,
  SiFramer,
  SiNextdotjs,
  SiOpenai,
  SiPostgresql,
  SiVite,
  SiThreedotjs,
  SiSocketdotio,
  SiSpringboot
} from 'react-icons/si';
import { FaJava, FaDatabase, FaMobileAlt, FaRobot, FaLaptop, FaCreditCard, FaChartBar } from 'react-icons/fa';
import { TbApi, TbBrandVscode } from 'react-icons/tb';
import { useRef, useState } from 'react';

// Brand colors and icon mapping
export const brandColors = {
  "React.js": "#61DAFB",
  "React": "#61DAFB",
  "React Native": "#61DAFB",
  "JavaScript": "#F7DF1E",
  "Vanilla JS": "#F7DF1E",
  "HTML5": "#E34F26",
  "CSS3": "#1572B6",
  "Tailwind CSS": "#06B6D4",
  "TailwindCSS": "#06B6D4",
  "Bootstrap": "#7952B3",
  "Vite": "#646CFF",
  "Next.js": "#8a8a8a",
  "Framer Motion": "#FF007F",
  "Spring Boot": "#6DB33F",
  "DBMS": "#00758F",
  "Node.js": "#339933",
  "Express": "#8a8a8a",
  "Express.js": "#8a8a8a",
  "MongoDB": "#47A248",
  "MySQL": "#4479A1",
  "SQL": "#00758F",
  "PostgreSQL": "#4169E1",
  "PHP": "#777BB4",
  "Java": "#007396",
  "Python": "#3776AB",
  "FastAPI": "#009688",
  "REST APIs": "#009688",
  "REST API": "#009688",
  "API Integration": "#009688",
  "GitHub API": "#8a8a8a",
  "OpenAI API": "#412991",
  "Socket.io": "#8a8a8a",
  "Plotly": "#3F4F75",
  "Stripe": "#635BFF",
  "Razorpay": "#0B72E7",
  "Clerk Auth": "#6C47FF",
  "App Development": "#3DDC84",
  "Vercel": "#8a8a8a",
  "Git": "#F05032",
  "GitHub": "#8a8a8a",
  "VS Code": "#007ACC",
  "Visual Studio Code": "#007ACC",
  "Postman": "#FF6C37",
  "AI Tools": "#FF9800",
  "Claude": "#D97706",
  "Responsive Design": "#a3a3a3",
  "Zustand": "#61DAFB",
  "Three.js": "#8a8a8a",
  "React Three Fiber": "#8a8a8a"
};

export const iconMap = {
  "React.js": <SiReact className="text-[#61DAFB]" />,
  "React": <SiReact className="text-[#61DAFB]" />,
  "React Native": <SiReact className="text-[#61DAFB]" />,
  "JavaScript": <SiJavascript className="text-[#F7DF1E] bg-black rounded-[2px] p-[0.5px]" />,
  "Vanilla JS": <SiJavascript className="text-[#F7DF1E] bg-black rounded-[2px] p-[0.5px]" />,
  "HTML5": <SiHtml5 className="text-[#E34F26]" />,
  "CSS3": <SiCss className="text-[#1572B6]" />,
  "Tailwind CSS": <SiTailwindcss className="text-[#06B6D4]" />,
  "TailwindCSS": <SiTailwindcss className="text-[#06B6D4]" />,
  "Bootstrap": <SiBootstrap className="text-[#7952B3]" />,
  "Vite": <SiVite className="text-[#646CFF]" />,
  "Next.js": <SiNextdotjs className="text-black dark:text-white" />,
  "Framer Motion": <SiFramer className="text-[#FF007F]" />,
  
  "Spring Boot": <SiSpringboot className="text-[#6DB33F]" />,
  "DBMS": <FaDatabase className="text-[#00758F]" />,
  "Node.js": <SiNodedotjs className="text-[#339933]" />,
  "Express": <SiExpress className="text-black dark:text-white" />,
  "Express.js": <SiExpress className="text-black dark:text-white" />,
  "MongoDB": <SiMongodb className="text-[#47A248]" />,
  "MySQL": <SiMysql className="text-[#4479A1]" />,
  "SQL": <FaDatabase className="text-[#00758F]" />,
  "PostgreSQL": <SiPostgresql className="text-[#4169E1]" />,
  "PHP": <SiPhp className="text-[#777BB4]" />,
  "Java": <FaJava className="text-[#007396]" />,
  "Python": <SiPython className="text-[#3776AB]" />,
  "FastAPI": <SiFastapi className="text-[#009688]" />,
  
  "REST APIs": <TbApi className="text-[#009688]" />,
  "REST API": <TbApi className="text-[#009688]" />,
  "API Integration": <TbApi className="text-[#009688]" />,
  "GitHub API": <SiGithub className="text-black dark:text-white" />,
  "OpenAI API": <SiOpenai className="text-[#412991]" />,
  "Socket.io": <SiSocketdotio className="text-black dark:text-white" />,
  "Plotly": <FaChartBar className="text-[#3F4F75]" />,
  
  "Stripe": <SiStripe className="text-[#635BFF]" />,
  "Razorpay": <FaCreditCard className="text-[#0B72E7]" />,
  "Clerk Auth": <SiClerk className="text-[#6C47FF]" />,
  
  "App Development": <FaMobileAlt className="text-[#3DDC84]" />,
  "Vercel": <SiVercel className="text-black dark:text-white" />,
  "Git": <SiGit className="text-[#F05032]" />,
  "GitHub": <SiGithub className="text-black dark:text-white" />,
  "VS Code": <TbBrandVscode className="text-[#007ACC]" />,
  "Visual Studio Code": <TbBrandVscode className="text-[#007ACC]" />,
  "Postman": <SiPostman className="text-[#FF6C37]" />,
  "AI Tools": <FaRobot className="text-[#FF9800]" />,
  "Claude": <SiAnthropic className="text-[#D97706]" />,
  "Responsive Design": <FaLaptop className="text-neutral-500" />,
  "Zustand": <SiReact className="text-[#61DAFB]" />,
  "Three.js": <SiThreedotjs className="text-black dark:text-white" />,
  "React Three Fiber": <SiThreedotjs className="text-black dark:text-white" />
};

// Custom Telemetry details for each skill to populate beautiful tooltips
const skillMetadata = {
  "React.js": { level: "EXPERT", xp: "3+ Years", desc: "Hooks, Fiber, component architecture" },
  "JavaScript": { level: "EXPERT", xp: "4+ Years", desc: "ES6+, Async, closures, engine internals" },
  "HTML5": { level: "EXPERT", xp: "4+ Years", desc: "Semantic markup, SEO, accessibility" },
  "CSS3": { level: "EXPERT", xp: "4+ Years", desc: "Flex, grid, transitions, hardware acceleration" },
  "Tailwind CSS": { level: "EXPERT", xp: "3+ Years", desc: "Utility-first CSS, custom design systems" },
  "TailwindCSS": { level: "EXPERT", xp: "3+ Years", desc: "Utility-first CSS, custom design systems" },
  "Bootstrap": { level: "PROFICIENT", xp: "2+ Years", desc: "Grid system, responsive prototyping" },
  "React Native": { level: "PROFICIENT", xp: "1+ Year", desc: "Cross-platform mobile apps, native bridges" },
  "App Development": { level: "PROFICIENT", xp: "1+ Year", desc: "Mobile builds, device API integrations" },
  "Vercel": { level: "EXPERT", xp: "3+ Years", desc: "CI/CD deployments, edge functions, routing" },
  "Git": { level: "EXPERT", xp: "3+ Years", desc: "Branching, rebasing, conflict resolution" },
  "GitHub": { level: "EXPERT", xp: "3+ Years", desc: "Team collaboration, actions, project workflows" },
  "VS Code": { level: "EXPERT", xp: "4+ Years", desc: "Workspace customization, debuggers, extensions" },
  "Visual Studio Code": { level: "EXPERT", xp: "4+ Years", desc: "Workspace customization, debuggers, extensions" },
  "Express": { level: "EXPERT", xp: "2+ Years", desc: "Middleware pattern, secure REST API systems" },
  "Express.js": { level: "EXPERT", xp: "2+ Years", desc: "Middleware pattern, secure REST API systems" },
  "MongoDB": { level: "EXPERT", xp: "2+ Years", desc: "NoSQL schemas, aggregation pipelines" },
  "MySQL": { level: "EXPERT", xp: "2+ Years", desc: "Relational modeling, indexing, optimization" },
  "SQL": { level: "EXPERT", xp: "2+ Years", desc: "Stored Procedures, complex queries, joins" },
  "PostgreSQL": { level: "PROFICIENT", xp: "1.5 Years", desc: "Relational schemas, JSONB, secure scaling" },
  "PHP": { level: "PROFICIENT", xp: "1.5 Years", desc: "Server-side templating, MVC architecture" },
  "Java": { level: "PROFICIENT", xp: "2+ Years", desc: "Object Oriented Principles, MVC, JDBC" },
  "Python": { level: "PROFICIENT", xp: "2+ Years", desc: "Scripts, data handling, API integrations" },
  "FastAPI": { level: "PROFICIENT", xp: "1+ Year", desc: "Pydantic parsing, async routes, Swagger docs" },
  "REST APIs": { level: "EXPERT", xp: "3+ Years", desc: "Endpoint design, HTTP compliance, payloads" },
  "API Integration": { level: "EXPERT", xp: "3+ Years", desc: "Secure handshakes, async fetch, error states" },
  "Postman": { level: "EXPERT", xp: "2+ Years", desc: "Endpoint mocking, variables, environment scripting" },
  "AI Tools": { level: "EXPERT", xp: "2+ Years", desc: "Prompt engineering, workflow automations" },
  "Claude": { level: "EXPERT", xp: "2+ Years", desc: "Anthropic API engineering, prompt pipelines" },
  "Zustand": { level: "EXPERT", xp: "2+ Years", desc: "Atomic state, global state orchestration" },
  "Three.js": { level: "PROFICIENT", xp: "1+ Year", desc: "3D scenes, lighting, material shading" },
  "React Three Fiber": { level: "PROFICIENT", xp: "1+ Year", desc: "3D react graph, canvas, custom mesh" },
  "Framer Motion": { level: "EXPERT", xp: "2+ Years", desc: "Spring physics, layout transitions, keyframes" },
  "Node.js": { level: "EXPERT", xp: "2+ Years", desc: "Async runtime, event loops, stream architecture" },
  "Stripe": { level: "EXPERT", xp: "2+ Years", desc: "Webhooks, payment intents, checkout pipelines" },
  "Razorpay": { level: "EXPERT", xp: "2+ Years", desc: "Merchant flow, payment links, gateway sync" },
  "Clerk Auth": { level: "EXPERT", xp: "2+ Years", desc: "Session JWTs, metadata hooks, MFA gates" }
};

// Helper to convert hex to RGB string
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "206, 86, 112";
};

function SkillCard({ skill }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  const brandColor = brandColors[skill.name] || "#ce5670";
  const rgbColor = hexToRgb(brandColor);
  const meta = skillMetadata[skill.name] || { level: "PROFICIENT", xp: "2+ Years", desc: "Development & deployment" };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const maxTilt = 8;
    const rX = -((y - rect.height / 2) / (rect.height / 2)) * maxTilt;
    const rY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

    setTilt({ x: rX, y: rY });
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleClick = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const newParticles = Array.from({ length: 10 }).map(() => ({
      id: Math.random(),
      x: clickX,
      y: clickY,
      angle: Math.random() * 360,
      distance: 45 + Math.random() * 45,
      size: 3 + Math.random() * 6
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 850);
  };

  return (
    <div className="relative overflow-visible select-none">
      <motion.div
        ref={cardRef}
        className="relative px-6 py-4 rounded-2xl border border-neutral-200/50 dark:border-white/5 bg-[#fcfbfa]/80 dark:bg-[#121214]/85 backdrop-blur-md shadow-sm dark:shadow-[0_8px_20px_rgba(0,0,0,0.25)] flex items-center gap-3 cursor-pointer overflow-visible will-change-transform z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.05 : 1,
          y: isHovered ? -3 : 0,
          borderColor: isHovered ? `rgba(${rgbColor}, 0.35)` : "rgba(229, 229, 229, 0.5)",
          boxShadow: isHovered 
            ? `0 12px 24px -8px rgba(${rgbColor}, 0.25), 0 0 20px -4px rgba(${rgbColor}, 0.15)` 
            : "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
        }}
        whileTap={{ scale: 0.94, rotate: -0.5 }}
        transition={{ type: "spring", stiffness: 350, damping: 18 }}
        style={{
          transformStyle: "preserve-3d",
          perspective: 800
        }}
      >
        {/* Flashlight Spotlight Effect */}
        {isHovered && (
          <div 
            className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle 90px at ${coords.x}px ${coords.y}px, rgba(${rgbColor}, 0.14), transparent 80%)`
            }}
          />
        )}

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
              boxShadow: `0 0 8px ${brandColor}`,
            }}
            initial={{ scale: 1, x: 0, y: 0, opacity: 1 }}
            animate={{
              x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
              y: Math.sin((p.angle * Math.PI) / 180) * p.distance,
              scale: 0,
              opacity: 0
            }}
            transition={{ duration: 0.8, ease: [0.1, 0.8, 0.3, 1] }}
          />
        ))}

        {/* Elevated Icon */}
        <motion.span 
          className="text-lg sm:text-xl shrink-0 flex items-center justify-center"
          animate={isHovered ? { rotate: [0, -12, 12, -12, 12, 0], scale: 1.25 } : { rotate: 0, scale: 1 }}
          transition={{ 
            rotate: { duration: 0.5, ease: "easeInOut" },
            scale: { type: "spring", stiffness: 300, damping: 15 }
          }}
          style={{ transformZ: 15 }}
        >
          {iconMap[skill.name] || <span className={`w-2 h-2 rounded-full ${skill.color} animate-pulse`} />}
        </motion.span>
        
        {/* Elevated Name */}
        <span 
          className="font-sans text-sm sm:text-base font-semibold tracking-wide text-neutral-800 dark:text-[#fcfbfa]"
          style={{ transformZ: 8 }}
        >
          {skill.name}
        </span>
      </motion.div>

      {/* Extraordinary Hover-Pause Diagnostic Tooltip */}
      {isHovered && (
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 bottom-[115%] w-[210px] bg-neutral-950/95 border border-white/10 p-4 rounded-xl shadow-[0_12px_28px_rgba(0,0,0,0.45)] text-left pointer-events-none z-50 flex flex-col gap-1.5 backdrop-blur-md"
          initial={{ opacity: 0, y: 8, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-mono text-[9px] font-bold tracking-widest text-[#ce5670] uppercase">// {meta.level}</span>
            <span className="font-mono text-[8px] text-neutral-400 font-medium">{meta.xp} XP</span>
          </div>
          <p className="font-sans text-xs text-neutral-200 font-semibold leading-tight leading-none uppercase tracking-tight text-white pt-0.5">
            {skill.name}
          </p>
          <p className="font-sans text-[10px] text-neutral-400 font-light leading-normal leading-tight pt-0.5">
            {meta.desc}
          </p>
          
          {/* Glowing bottom indicator */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-neutral-950/95" />
        </motion.div>
      )}
    </div>
  );
}

// Inline wrap function to avoid external dependency issues
const wrapValue = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

// Reusable Velocity-Sensitive Marquee Component
function VelocityMarquee({ items, direction = -1, baseSpeed = 0.5 }) {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const baseX = useMotionValue(0);

  // Track page scroll velocity
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1500], [0, 6], { clamp: false });

  // Animates the marquee translation on animation frame
  useAnimationFrame((time, delta) => {
    if (!containerRef.current) return;
    
    // Slow to absolute crawl on hover, otherwise run at normal speed
    const currentSpeed = isHovered ? 0.03 : baseSpeed;
    
    // Calculate basic scrolling delta
    let moveBy = direction * currentSpeed * (delta / 100);
    
    // Add scroll velocity boost
    const scrollBoost = velocityFactor.get();
    if (scrollBoost > 0.05) {
      moveBy += direction * scrollBoost * 0.18;
    }

    baseX.set(baseX.get() + moveBy);
  });

  // Infinite looping translation: wrap position between -50% and 0%
  const x = useTransform(baseX, (v) => `${wrapValue(-50, 0, v)}%`);

  // Repeat the items list to ensure seamless infinite looping background coverage
  const doubledItems = [...items, ...items, ...items, ...items];

  return (
    <div 
      ref={containerRef}
      className="w-full relative py-4 overflow-hidden mask-gradient z-10 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div 
        className="flex w-max gap-4 whitespace-nowrap"
        style={{ x }}
      >
        {doubledItems.map((skill, idx) => (
          <SkillCard key={`skill-${idx}`} skill={skill} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {

  const row1Skills = [
    { name: "React.js" },
    { name: "JavaScript" },
    { name: "HTML5" },
    { name: "CSS3" },
    { name: "Tailwind CSS" },
    { name: "Bootstrap" },
    { name: "React Native" },
    { name: "App Development" },
    { name: "Vite" },
    { name: "Framer Motion" },
    { name: "Next.js" },
    { name: "Zustand" },
    { name: "Three.js" },
    { name: "React Three Fiber" }
  ];

  const row2Skills = [
    { name: "Node.js" },
    { name: "Express" },
    { name: "Spring Boot" },
    { name: "DBMS" },
    { name: "MongoDB" },
    { name: "MySQL" },
    { name: "SQL" },
    { name: "PostgreSQL" },
    { name: "PHP" },
    { name: "Java" },
    { name: "Python" },
    { name: "FastAPI" },
    { name: "REST APIs" },
    { name: "API Integration" },
    { name: "Git" },
    { name: "GitHub" },
    { name: "VS Code" },
    { name: "Postman" },
    { name: "AI Tools" },
    { name: "Claude" }
  ];

  return (
    <section className="relative w-full py-8 sm:py-16 md:py-24 text-neutral-800 dark:text-[#fcfbfa] transition-colors duration-300 bg-transparent flex flex-col items-center overflow-hidden select-none">
      
      <div className="max-w-[1100px] w-full px-6 md:px-12 z-10 relative mb-12 flex flex-col items-center">
        <span className="text-neutral-400 dark:text-neutral-600 font-light text-base mb-4 block">+</span>
        <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 font-sans text-xs sm:text-sm font-bold tracking-widest uppercase mb-4">
          <span className="text-purple-500 text-sm">✦</span>
          <span>SKILLS</span>
        </div>
        <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white lowercase mb-4 text-center">
          toolkit & capabilities
        </h2>
      </div>

      {/* Double Row Scrolling Marquees in Opposite Directions */}
      <div className="w-full flex flex-col gap-5 py-4 overflow-visible">
        {/* Row 1: Leftward Scrolling */}
        <VelocityMarquee items={row1Skills} direction={-1} baseSpeed={0.2} />
        
        {/* Row 2: Rightward Scrolling */}
        <VelocityMarquee items={row2Skills} direction={1} baseSpeed={0.2} />
      </div>

    </section>
  );
}
