import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [stage, setStage] = useState(1); // 1 = hi text, 2 = shaking hand filled in white
  const canvasRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev === 1 ? 2 : 1));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const trail = [];
    const mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      mouse.x = x;
      mouse.y = y;
      mouse.active = true;

      // Push point with current timestamp
      if (trail.length === 0 || trail[trail.length - 1].x !== x || trail[trail.length - 1].y !== y) {
        trail.push({ x, y, time: Date.now() });
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const parentSection = canvas.parentElement;
    parentSection.addEventListener('mousemove', handleMouseMove);
    parentSection.addEventListener('mouseleave', handleMouseLeave);

    const isDark = () => document.documentElement.classList.contains('dark');

    const draw = () => {
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);
      const dark = isDark();

      // Draw interactive grid dots (increased spacing to 60px to reduce dot count)
      const cols = Math.ceil(w / 60) + 1;
      const rows = Math.ceil(h / 60) + 1;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const gx = c * 60;
          const gy = r * 60;
          
          let outerOpacity = dark ? 0.08 : 0.14;
          let innerRadius = 2.6;
          let innerOpacity = dark ? 0.14 : 0.24;

          // Check distance to the entire active tail trail (so dots shrink/glow along the whole trail line)
          if (trail.length > 0) {
            let minDist = Infinity;
            for (let i = 0; i < trail.length; i++) {
              const dist = Math.hypot(gx - trail[i].x, gy - trail[i].y);
              if (dist < minDist) {
                minDist = dist;
              }
            }

            const maxDist = 95; // distance of influence around the trail
            if (minDist < maxDist) {
              const factor = 1 - (minDist / maxDist); // 0 to 1
              
              // Shrink: inner dot shrinks inside the outer boundary (from 2.6px down to 0px)
              innerRadius = 2.6 - (factor * 2.6);
              
              // Highlight: inner dot opacity increases
              innerOpacity = dark 
                ? 0.14 + (factor * 0.51) 
                : 0.24 + (factor * 0.46);

              // Outer boundary ring highlights slightly
              outerOpacity = dark
                ? 0.08 + (factor * 0.16)
                : 0.14 + (factor * 0.22);
            }
          }

          // Draw outer ring (constant 3.6px boundary)
          ctx.beginPath();
          ctx.arc(gx, gy, 3.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 85, 0, ${outerOpacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();

          // Draw inner dot (shrinks inside the ring)
          if (innerRadius > 0.1) {
            ctx.beginPath();
            ctx.arc(gx, gy, innerRadius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 85, 0, ${innerOpacity})`;
            ctx.fill();
          }
        }
      }

      // Age out old trail points (older than 220ms)
      const now = Date.now();
      while (trail.length > 0 && now - trail[0].time > 220) {
        trail.shift();
      }

      // Draw continuous cursor tail line (segment connecting all history coordinates)
      if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        
        ctx.strokeStyle = '#ff5500';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Add subtle glow in dark mode
        if (dark) {
          ctx.shadowColor = '#ff5500';
          ctx.shadowBlur = 4;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.stroke();
        
        // Reset shadow
        ctx.shadowBlur = 0;
      }

      // Draw active cursor head dot
      if (trail.length > 0) {
        const head = trail[trail.length - 1];
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = '#ff5500';
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      parentSection.removeEventListener('mousemove', handleMouseMove);
      parentSection.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-100px)] w-full flex items-start px-8 md:px-24 pt-48 md:pt-68 pb-24 overflow-hidden select-none">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none w-full h-full z-0" />
      
      {/* MAIN TEXT AREA (Left-Aligned) */}
      <div className="max-w-4xl flex flex-col items-start text-left z-10 relative">
        
        {/* DECORATIVE DEVELOPER DOODLES (Floating around the text container) */}
        
        {/* Icon 1: Top-Left (Sketchy Happy Robot Head, sitting above the "Hi" badge) */}
        <motion.div 
          className="absolute -top-24 left-6 opacity-80 pointer-events-none"
          initial={{ rotate: -15, scale: 0.8 }}
          animate={{ 
            y: [0, -6, 0],
            rotate: [-15, -10, -15]
          }}
          transition={{ 
            duration: 4.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          <svg viewBox="0 0 100 100" className="w-20 h-20 stroke-[#ff5500] fill-none stroke-[2.5] stroke-linecap-round stroke-linejoin-round">
            <path d="M 25,30 C 25,28 75,28 75,30 C 78,48 78,58 75,70 C 75,72 25,72 25,70 C 22,58 22,48 25,30 Z" />
            <path d="M 50,30 L 50,15" />
            <circle cx="50" cy="12" r="3.5" fill="#ff5500" />
            <path d="M 40,12 L 43,12 M 57,12 L 60,12" strokeWidth="1.5" />
            <circle cx="38" cy="48" r="4.5" fill="#ff5500" />
            <circle cx="62" cy="48" r="4.5" fill="#ff5500" />
            <path d="M 44,60 Q 50,65 56,60" />
            <path d="M 22,48 L 15,48 M 78,48 L 85,48" />
          </svg>
        </motion.div>

        {/* Icon 2: Top-Right (Sketchy Cute Floppy Disk, sitting to the right of Shreya) */}
        <motion.div 
          className="absolute -top-16 right-4 md:right-12 opacity-80 pointer-events-none"
          initial={{ rotate: 10, scale: 0.9 }}
          animate={{ 
            y: [0, 8, 0],
            rotate: [10, 15, 10]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 0.5
          }}
        >
          <svg viewBox="0 0 100 100" className="w-24 h-24 stroke-[#ff5500] fill-none stroke-[2.5] stroke-linecap-round stroke-linejoin-round">
            <path d="M 20,20 L 72,20 L 82,30 L 82,80 L 20,80 Z" />
            <path d="M 35,20 L 35,40 L 60,40 L 60,20" />
            <path d="M 42,26 L 42,34 M 53,26 L 53,34" strokeWidth="1.5" />
            <path d="M 28,52 L 74,52 L 74,80 L 28,80 Z" />
            <circle cx="44" cy="62" r="3" fill="#ff5500" />
            <circle cx="58" cy="62" r="3" fill="#ff5500" />
            <path d="M 47,69 Q 51,72 55,69" />
          </svg>
        </motion.div>

        {/* Intro Badge & Title */}
        <motion.div 
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 select-none mb-6 mt-4"
        >
          <span className="flex items-center justify-center w-20 h-20 rounded-full bg-[#ff5500] text-white font-handwritten text-5xl font-bold overflow-hidden relative select-none shrink-0">
            <AnimatePresence mode="wait">
              {stage === 1 ? (
                <motion.span
                  key="hi-text"
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -32, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block"
                >
                  Hi
                </motion.span>
              ) : (
                <motion.span
                  key="shaking-hand"
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="inline-block"
                >
                  <motion.span
                    className="inline-block origin-[70%_70%]"
                    animate={{ 
                      rotate: [0, 14, -8, 14, -4, 10, 0] 
                    }}
                    transition={{ 
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: "easeInOut"
                    }}
                  >
                    <svg viewBox="0 0 24 24" className="w-10 h-10 fill-white stroke-[#ff5500] stroke-[1] stroke-linecap-round stroke-linejoin-round">
                      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15V4a2 2 0 1 1 4 0v7a.5.5 0 0 0 1 0V2a2 2 0 1 1 4 0v9a.5.5 0 0 0 1 0V4a2 2 0 1 1 4 0z" />
                    </svg>
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <span className="font-handwritten text-5xl md:text-6xl text-neutral-800 dark:text-neutral-200">
            there, I am <span className="text-[#ff5500]">Shreya</span>
          </span>
        </motion.div>

        {/* Big Bold Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display text-[9vw] md:text-[6.5rem] tracking-tight leading-[0.9] text-neutral-900 dark:text-white uppercase mb-8 select-all font-black"
        >
          A SOFTWARE DEVELOPER
        </motion.h1>

        {/* Subtitle text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-handwritten text-2xl md:text-3xl text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed relative w-full"
        >
          <span>who loves <span className="text-[#ff5500]">building things</span> that live on the web.</span>
          
          {/* Icon 3: Bottom-Right (Sketchy Code Winged Beetle Bug, sitting below the subtitle) */}
          <motion.div 
            className="absolute -bottom-24 right-4 md:-right-24 opacity-80 pointer-events-none hidden sm:block"
            initial={{ rotate: 5, scale: 0.85 }}
            animate={{ 
              y: [0, -5, 0],
              rotate: [5, 2, 5]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
          >
            <svg viewBox="0 0 100 100" className="w-22 h-22 stroke-[#ff5500] fill-none stroke-[2.5] stroke-linecap-round stroke-linejoin-round">
              <circle cx="50" cy="28" r="8" />
              <path d="M 44,22 Q 38,14 34,17 M 56,22 Q 62,14 66,17" />
              <path d="M 50,36 C 30,40 30,76 50,80 C 70,76 70,40 50,36 Z" />
              <path d="M 50,36 L 50,80" />
              <path d="M 38,48 L 32,54 L 38,60" />
              <path d="M 62,48 L 68,54 L 62,60" />
              <path d="M 32,46 L 22,42 M 30,58 L 18,58 M 32,70 L 22,74 M 68,46 L 78,42 M 70,58 L 82,58 M 68,70 L 78,74" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
