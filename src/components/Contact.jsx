import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

// Helper to convert hex to RGB string for custom alphas
const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result 
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "206, 86, 112";
};

const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/shreya-mhaisne-52928333a/",
    color: "#0A66C2",
    rotation: -4,
  },
  {
    name: "GitHub",
    url: "https://github.com/ShreyaMhaisne",
    color: "#27272a",
    rotation: 5,
  },
  {
    name: "Email Me",
    url: "mailto:pshreeya050@gmail.com",
    color: "#ce5670",
    rotation: -2,
  }
];

export default function Contact() {
  const boardRef = useRef(null);
  const containerRef = useRef(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Aurora Ambient Mouse Coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth Springs for Aurora coordinates
  const springX = useSpring(mouseX, { stiffness: 45, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 45, damping: 22 });

  // Draggable Card Positions for Easter Eggs
  const formX = useMotionValue(0);
  const formY = useMotionValue(0);
  const polaroidX = useMotionValue(0);
  const polaroidY = useMotionValue(0);

  // Easter Egg Unlocked States
  const [unlockedCoffee, setUnlockedCoffee] = useState(false);
  const [unlockedBug, setUnlockedBug] = useState(false);
  const secretsFound = (unlockedCoffee ? 1 : 0) + (unlockedBug ? 1 : 0);

  // Copy Email State
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState('idle'); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState('');
  const [showPlane, setShowPlane] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleFormDrag = () => {
    // Check offsets: if the Post-it Form Card is dragged to the top-right corner of the board
    const xVal = formX.get();
    const yVal = formY.get();
    if (xVal > 160 && yVal < -100) {
      setUnlockedCoffee(true);
    }
  };

  const handlePolaroidDrag = () => {
    // Check offsets: if the Polaroid Card is dragged to the bottom-left corner of the board
    const xVal = polaroidX.get();
    const yVal = polaroidY.get();
    if (xVal < -160 && yVal > 100) {
      setUnlockedBug(true);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('pshreeya050@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = 'mailto:pshreeya050@gmail.com';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('sending');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/pshreeya050@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Inquiry from ${formData.name}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormState('success');
      setShowPlane(true);
      setTimeout(() => {
        setShowPlane(false);
      }, 2000);
    } catch {
      setFormState('error');
      setErrorMessage('Could not send right now. Please email pshreeya050@gmail.com directly.');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setFormState('idle');
    setErrorMessage('');
  };

  return (
    <section 
      id="connect" 
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 md:px-12 pt-14 sm:pt-28 pb-12 sm:pb-20 text-neutral-800 dark:text-[#fafafa] transition-colors duration-300 select-none bg-transparent overflow-hidden"
    >
      {/* Ambient Cursor-Tracking Aurora Glow effect */}
      <motion.div 
        className="absolute w-[450px] h-[450px] rounded-full pointer-events-none z-0 opacity-60 dark:opacity-40"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(206,86,112,0.12) 0%, rgba(139,92,246,0.08) 45%, rgba(96,165,250,0.03) 75%, transparent 100%)',
          filter: 'blur(90px)',
          mixBlendMode: 'screen'
        }}
      />

      {/* Title block */}
      <div className="max-w-[1100px] w-full z-10 flex flex-col items-center mb-8">
        <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 font-sans text-xs sm:text-sm font-bold tracking-widest uppercase mb-2">
          <span className="text-[#ce5670] text-sm">✦</span>
          <span>CONNECT BOARD</span>
        </div>
        <h2 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 dark:text-white text-center leading-none">
          Let's build something together
        </h2>
        <p className="font-handwritten text-lg sm:text-xl text-neutral-500 dark:text-neutral-400 mt-2 text-center">
          {isMobile ? "(feel free to check the info and links below!)" : "(everything on this board is draggable! feel free to organize it)"}
        </p>

        {/* Quick Status, Copy Email & Secrets Counter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-sans text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Open to SDE / Full-Stack roles · Replies within 24h
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-white/10 bg-[#fafafa]/90 dark:bg-[#0a0a0a]/90 hover:border-[#ce5670]/50 text-neutral-700 dark:text-neutral-200 font-sans text-xs font-semibold shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <span>{copiedEmail ? 'Copied to clipboard! ✓' : 'Copy pshreeya050@gmail.com'}</span>
          </button>

          {!isMobile && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-dashed border-neutral-300 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 font-handwritten text-sm">
              <span>{secretsFound === 2 ? '🎉 2/2 secrets found!' : `🔍 ${secretsFound}/2 secrets found`}</span>
            </div>
          )}
        </div>
      </div>

      {/* Draggable Bulletin Board */}
      <div 
        ref={boardRef}
        className="max-w-6xl w-full grid grid-cols-1 gap-6 justify-items-center lg:flex lg:flex-row lg:flex-wrap lg:justify-center lg:items-start lg:gap-10 relative z-10 mx-auto px-4 min-h-[520px]"
      >
        {/* UNLOCKED STICKERS IN BOARD CORNERS */}
        <AnimatePresence>
          {unlockedCoffee && (
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 12 }}
              className="absolute top-2 right-4 w-32 flex flex-col items-center bg-[#fafafa] dark:bg-[#0a0a0a] p-3 rounded-2xl shadow-xl border border-amber-200/40 dark:border-amber-900/30 z-0 pointer-events-auto select-none"
            >
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-amber-600 dark:text-amber-500 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round" xmlns="http://www.w3.org/2000/svg">
                <path d="M 6 4 Q 7 6 6 8 M 10 4 Q 11 6 10 8 M 14 4 Q 15 6 14 8" strokeWidth="1.8" />
                <path d="M 4 10 L 4 19 C 4 21 16 21 16 19 L 16 10 Z" />
                <path d="M 16 12 C 19 12 19 17 16 17" />
              </svg>
              <span className="font-handwritten text-xs text-amber-700 dark:text-amber-500 font-bold mt-1.5 text-center leading-tight">found coffee! ☕</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {unlockedBug && (
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: 20 }}
              animate={{ scale: 1, opacity: 1, rotate: -8 }}
              className="absolute bottom-2 left-4 w-32 flex flex-col items-center bg-[#fafafa] dark:bg-[#0a0a0a] p-3 rounded-2xl shadow-xl border border-emerald-200/40 dark:border-emerald-900/30 z-0 pointer-events-auto select-none"
            >
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-emerald-600 dark:text-emerald-500 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="7" r="3" />
                <path d="M 10 4 Q 8 2 9 1 M 14 4 Q 16 2 15 1" strokeWidth="1.8" />
                <path d="M 9 10 C 9 18 15 18 15 10 Z" />
                <line x1="12" y1="10" x2="12" y2="17" />
                <path d="M 6 10 L 9 11 M 18 10 L 15 11" />
                <path d="M 5 14 L 9 13.5 M 19 14 L 15 13.5" />
                <path d="M 6 18 L 9 16 M 18 18 L 15 16" />
              </svg>
              <span className="font-handwritten text-xs text-emerald-700 dark:text-emerald-500 font-bold mt-1.5 text-center leading-tight">found bug! 🐛</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PAPER AIRPLANE ANIMATION LAYER */}
        <AnimatePresence>
          {showPlane && (
            <motion.div
              initial={{ x: -100, y: 150, rotate: 42, opacity: 0 }}
              animate={{ 
                x: [ -100, 300, 900 ], 
                y: [ 150, -100, -350 ], 
                rotate: [ 42, 25, -15 ],
                opacity: [ 0, 1, 0.8, 0 ]
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="absolute pointer-events-none z-50 text-[#ce5670]"
              style={{ left: '10%', bottom: '20%' }}
            >
              <div className="flex flex-col items-center">
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current drop-shadow-[0_10px_15px_rgba(206,86,112,0.3)]" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 0l-6 22-5-6-7 4 3-8-9-4z"/>
                </svg>
                <span className="font-handwritten text-sm text-[#ce5670] mt-1 bg-[#fafafa]/80 dark:bg-[#0a0a0a]/80 px-2 py-0.5 rounded-full border border-dashed border-[#ce5670]">Sending...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          drag={!isMobile}
          dragConstraints={boardRef}
          dragElastic={0.2}
          onDrag={handleFormDrag}
          style={isMobile ? {} : { x: formX, y: formY }}
          whileDrag={{ scale: 1.02, zIndex: 40 }}
          className="hidden sm:flex w-full sm:w-[420px] bg-[#fafafa] dark:bg-[#0a0a0a] border-2 border-[#fef08a]/80 dark:border-[#854d0e]/30 p-6 sm:p-8 rounded-2xl shadow-xl cursor-grab active:cursor-grabbing relative flex-col transform rotate-[-1.5deg] z-10 transition-colors duration-300"
        >
          {/* Tape Sticky decoration */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 tape-effect transform -rotate-1 z-20 pointer-events-none" />

          {formState !== 'success' ? (
            <form onSubmit={handleSubmit} className="flex flex-col w-full text-left">
              <h3 className="font-handwritten text-2xl sm:text-3xl font-bold text-neutral-800 dark:text-[#fbf9f4] mb-5">
                leave a message...
              </h3>

              {/* Name field */}
              <div className="flex flex-col gap-1 w-full mb-4">
                <label className="font-handwritten text-sm text-neutral-500 dark:text-neutral-400">Your Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="enter name..."
                  className="w-full bg-transparent border-b-2 border-dashed border-neutral-300 dark:border-neutral-700 py-1 px-1 focus:border-[#ce5670] dark:focus:border-[#ce5670] outline-none font-handwritten text-lg transition-colors placeholder-neutral-400"
                />
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-1 w-full mb-4">
                <label className="font-handwritten text-sm text-neutral-500 dark:text-neutral-400">Your Email</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="enter email..."
                  className="w-full bg-transparent border-b-2 border-dashed border-neutral-300 dark:border-neutral-700 py-1 px-1 focus:border-[#ce5670] dark:focus:border-[#ce5670] outline-none font-handwritten text-lg transition-colors placeholder-neutral-400"
                />
              </div>

              {/* Message field */}
              <div className="flex flex-col gap-1 w-full mb-6">
                <label className="font-handwritten text-sm text-neutral-500 dark:text-neutral-400">Message</label>
                <textarea 
                  rows="4" 
                  required 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="write message..."
                  className="w-full bg-transparent border-b-2 border-dashed border-neutral-300 dark:border-neutral-700 py-1 px-1 focus:border-[#ce5670] dark:focus:border-[#ce5670] outline-none font-handwritten text-lg transition-colors resize-none placeholder-neutral-400"
                />
              </div>

              {/* Send Button with paperclip decorative overlay */}
              {formState === 'error' && errorMessage && (
                <p className="font-sans text-xs text-rose-500 mb-3">{errorMessage}</p>
              )}
              <button 
                type="submit" 
                disabled={formState === 'sending'}
                className="w-full py-2.5 bg-[#ce5670] hover:bg-[#b53c56] text-white font-handwritten text-xl font-bold rounded-xl transition-all shadow-[0_4px_10px_rgba(206,86,112,0.25)] active:scale-95 cursor-pointer disabled:opacity-50 select-none relative"
              >
                {formState === 'sending' ? 'Sending...' : 'Send Message ✉️'}
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center w-full"
            >
              <span className="text-5xl mb-4">✈️</span>
              <h3 className="font-handwritten text-3xl font-bold text-neutral-800 dark:text-[#fbf9f4] mb-2">
                message sent!
              </h3>
              <p className="font-handwritten text-lg text-neutral-500 dark:text-neutral-400 mb-6">
                it flew right into my inbox. thanks for writing, {formData.name}!
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2 border-2 border-dashed border-[#ce5670] text-[#ce5670] rounded-xl hover:bg-[#ce5670] hover:text-white font-handwritten text-base font-bold transition-all cursor-pointer"
              >
                write another
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* CARD 2: RULED INDEX CARD (CONTACT DETAILS) */}
        <motion.div
          drag={!isMobile}
          dragConstraints={boardRef}
          dragElastic={0.2}
          whileDrag={{ scale: 1.02, zIndex: 40 }}
          className="w-full sm:w-[340px] rounded-2xl shadow-xl border border-neutral-200/50 dark:border-neutral-800/80 ruled-paper overflow-hidden cursor-grab active:cursor-grabbing p-6 pt-10 pb-8 flex flex-col justify-start transform rotate-[1.2deg] z-20 transition-colors duration-300"
        >
          {/* Pushpin SVG */}
          <svg viewBox="0 0 100 100" className="absolute top-1 left-1/2 -translate-x-1/2 w-9 h-9 transform -rotate-[12deg] z-30 filter drop-shadow-[2px_3px_2px_rgba(0,0,0,0.35)] pointer-events-none">
            <line x1="35" y1="65" x2="18" y2="82" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 32 68 L 68 32 C 70 30 74 34 72 36 L 36 72 C 34 74 30 70 32 68 Z" fill="#b53c56" />
            <path d="M 38 60 L 60 40 C 65 35 75 45 70 50 L 50 70 C 45 75 33 65 38 60 Z" fill="#ce5670" stroke="#b53c56" strokeWidth="1.5" />
            <circle cx="56" cy="44" r="8" fill="#e98098" />
          </svg>

          <h3 className="font-handwritten text-2xl font-bold text-neutral-800 dark:text-[#e5dfd5] mb-2 leading-8">
            office board:
          </h3>
          <ul className="flex flex-col font-handwritten text-lg text-neutral-700 dark:text-neutral-300 space-y-[0px] leading-8 text-left">
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">location:</span> Pune, India 🇮🇳
            </li>
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">working status:</span> Open to Work
            </li>
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">role type:</span> SDE / Full-Stack
            </li>
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">email:</span> pshreeya050@gmail.com
            </li>
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">coffee:</span> active consumer ☕
            </li>
            <li className="border-b border-transparent">
              <span className="text-[#ce5670] font-bold">interests:</span> WebGL, CSS Art, React
            </li>
          </ul>
        </motion.div>

        {/* CARD 3: POLAROID PHOTO SOCIAL COLLAGE */}
        <motion.div
          drag={!isMobile}
          dragConstraints={boardRef}
          dragElastic={0.2}
          onDrag={handlePolaroidDrag}
          style={isMobile ? {} : { x: polaroidX, y: polaroidY }}
          whileDrag={{ scale: 1.02, zIndex: 40 }}
          className="w-[280px] bg-[#fafafa] dark:bg-[#0a0a0a] border border-neutral-200/60 dark:border-neutral-800/80 p-4 pb-6 rounded-lg shadow-2xl flex flex-col gap-4 transform rotate-[-2.2deg] z-10 cursor-grab active:cursor-grabbing transition-colors duration-300 relative"
        >
          {/* Paperclip SVG */}
          <svg
            viewBox="0 0 50 100"
            className="absolute -top-5 left-6 w-8 h-16 text-[#ce5670] transform rotate-[-12deg] origin-center z-30 filter drop-shadow-[2px_3px_2px_rgba(0,0,0,0.22)] pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          >
            <path d="M 20 62 L 20 30 A 5 5 0 0 1 30 30 L 30 62 A 10 10 0 0 1 10 62 L 10 20 A 15 15 0 0 1 40 20 L 40 52 A 7.5 7.5 0 0 1 25 52" />
          </svg>

          {/* Photo area with custom SVG Desk illustration */}
          <div className="w-full aspect-[4/3] bg-neutral-900 dark:bg-black rounded border border-neutral-200/10 flex items-center justify-center overflow-hidden relative group">
            <svg viewBox="0 0 100 75" className="w-[85%] h-[85%] text-[#ce5670]/70 dark:text-[#ce5670]/90 fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round">
              {/* Laptop */}
              <rect x="25" y="25" width="50" height="32" rx="2" />
              <line x1="20" y1="57" x2="80" y2="57" strokeWidth="2.5" />
              <line x1="45" y1="57" x2="48" y2="61" />
              <line x1="55" y1="57" x2="52" y2="61" />
              <line x1="48" y1="61" x2="52" y2="61" strokeWidth="2" />
              {/* Code tags on monitor */}
              <path d="M 38 38 L 34 41 L 38 44 M 62 38 L 66 41 L 62 44" />
              {/* Coffee Mug */}
              <path d="M 12 48 L 12 60 C 12 62 18 62 18 60 L 18 48 Z" />
              <path d="M 18 51 C 21 51 21 57 18 57" strokeWidth="1.2" />
              {/* Plant pot */}
              <path d="M 83 45 L 87 45 L 85 57 L 81 57 Z" />
              <path d="M 81 41 Q 84 35 83 37 Q 87 35 86 41" strokeWidth="1.2" />
              {/* Desk Surface Line */}
              <line x1="5" y1="68" x2="95" y2="68" strokeWidth="1.5" className="text-neutral-400" />
            </svg>
            <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors pointer-events-none" />
          </div>

          <div className="flex flex-col items-center">
            <span className="font-signature text-3xl text-neutral-800 dark:text-[#fbf9f4]">
              let's talk!
            </span>
            <p className="font-handwritten text-xs text-neutral-400 uppercase tracking-widest mt-1">
              social bookmarks
            </p>

            {/* Social stickers taped in place */}
            <div className="flex flex-col w-full gap-3 mt-4">
              {socialLinks.map((link) => {
                const rgb = hexToRgb(link.color);
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-1.5 rounded text-center text-white font-handwritten text-base font-bold shadow-md hover:scale-105 active:scale-95 transition-all select-none relative block overflow-hidden"
                    style={{
                      backgroundColor: link.color,
                      transform: `rotate(${link.rotation}deg)`,
                      boxShadow: `0 4px 10px rgba(${rgb}, 0.25)`
                    }}
                  >
                    {/* Tape graphic representation inside the link */}
                    <div className="absolute -left-1 top-0 w-3 h-full bg-white/20 border-r border-dashed border-white/30 transform -rotate-12 pointer-events-none" />
                    {link.name}
                    <div className="absolute -right-1 top-0 w-3 h-full bg-white/20 border-l border-dashed border-white/30 transform rotate-12 pointer-events-none" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
