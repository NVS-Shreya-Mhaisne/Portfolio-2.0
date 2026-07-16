import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const springTransition = { duration: 0.08, ease: "easeOut" };

export default function Navbar({ activePage, setActivePage }) {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
        setIsMenuOpen(false); // Close dropdown menu immediately on scroll down
      } else {
        setIsScrolled(false);
        setIsMenuOpen(false); // Auto-close menu if scroll back to top
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="flex items-center justify-between w-full py-4 px-6 md:px-12 select-none gap-6 pointer-events-none">
      
      {/* Invisible Left Spacer (to balance flex centering on desktop) */}
      <div className="flex-1 hidden md:block" />

      {/* Capsule Pill (Center) */}
      <div className="flex-1 md:flex-initial flex justify-start md:justify-center items-center shrink-0 relative pointer-events-auto">
        <motion.div 
          layout
          transition={springTransition}
          className="px-3.5 py-2 rounded-full border border-neutral-200/50 dark:border-white/10 bg-[#fafafa]/85 dark:bg-[#0a0a0a]/85 backdrop-blur-md flex items-center shadow-lg dark:shadow-[0_15px_30px_rgba(0,0,0,0.4)] w-fit"
        >
          
          {/* Brand */}
          <motion.div 
            layout
            transition={springTransition}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
            onClick={() => setActivePage && setActivePage('home')}
          >
            <span className="font-sans font-extrabold tracking-wider text-neutral-900 dark:text-white text-xs sm:text-sm uppercase">
              SHREYA
            </span>
          </motion.div>

          {!isScrolled && (
            <motion.div 
              key="spacer"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={springTransition}
              className="w-14 shrink-0" 
            />
          )}

          {!isScrolled && (
            <motion.div 
              key="nav-links"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={springTransition}
              className="flex items-center gap-4 sm:gap-6 font-sans text-xs sm:text-sm font-bold text-neutral-600 dark:text-neutral-300 overflow-hidden whitespace-nowrap"
            >
              <span 
                className="hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer capitalize"
                onClick={() => {
                  if (activePage === 'home') {
                    const element = document.getElementById('experience');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    if (setActivePage) {
                      setActivePage('home');
                      setTimeout(() => {
                        const element = document.getElementById('experience');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }
                }}
              >
                Work
              </span>

              <span 
                className={`hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer capitalize ${
                  activePage === 'projects' ? 'text-neutral-900 dark:text-white' : ''
                }`}
                onClick={() => setActivePage && setActivePage('projects')}
              >
                Projects
              </span>

              <span 
                className={`hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer capitalize ${
                  activePage === 'about' ? 'text-neutral-900 dark:text-white' : ''
                }`}
                onClick={() => setActivePage && setActivePage('about')}
              >
                About
              </span>

              <span 
                className={`hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer capitalize ${
                  activePage === 'resume' ? 'text-neutral-900 dark:text-white' : ''
                }`}
                onClick={() => setActivePage && setActivePage('resume')}
              >
                Resume
              </span>
            </motion.div>
          )}

          {isScrolled && (
            <motion.button 
              key="menu-button"
              layout
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={springTransition}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center w-7 h-7 rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800 cursor-pointer shrink-0 ml-2"
              title="Menu"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </motion.button>
          )}
        </motion.div>

        {/* Floating Dropdown Menu (underneath when scrolled & open) */}
        <AnimatePresence>
          {isScrolled && isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10, scale: 0.95, x: "-50%" }}
              animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
              exit={{ opacity: 0, y: -10, scale: 0.95, x: "-50%" }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="absolute top-[120%] left-1/2 w-48 p-2 rounded-2xl border border-neutral-200/50 dark:border-white/10 bg-[#fafafa]/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md shadow-xl flex flex-col gap-1 z-50"
            >
              <span 
                className="px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer text-xs sm:text-sm font-bold text-neutral-600 dark:text-neutral-300 transition-colors"
                onClick={() => {
                  setIsMenuOpen(false);
                  if (activePage === 'home') {
                    const element = document.getElementById('experience');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    if (setActivePage) {
                      setActivePage('home');
                      setTimeout(() => {
                        const element = document.getElementById('experience');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }
                }}
              >
                Work
              </span>
              <span 
                className={`px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer text-xs sm:text-sm font-bold transition-colors ${
                  activePage === 'projects' ? 'text-neutral-900 dark:text-white bg-neutral-100/50 dark:bg-neutral-800/50' : 'text-neutral-600 dark:text-neutral-300'
                }`}
                onClick={() => {
                  setActivePage && setActivePage('projects');
                  setIsMenuOpen(false);
                }}
              >
                Projects
              </span>
              <span 
                className={`px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer text-xs sm:text-sm font-bold transition-colors ${
                  activePage === 'about' ? 'text-neutral-900 dark:text-white bg-neutral-100/50 dark:bg-neutral-800/50' : 'text-neutral-600 dark:text-neutral-300'
                }`}
                onClick={() => {
                  setActivePage && setActivePage('about');
                  setIsMenuOpen(false);
                }}
              >
                About
              </span>
              <span 
                className={`px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer text-xs sm:text-sm font-bold transition-colors ${
                  activePage === 'resume' ? 'text-neutral-900 dark:text-white bg-neutral-100/50 dark:bg-neutral-800/50' : 'text-neutral-600 dark:text-neutral-300'
                }`}
                onClick={() => {
                  setActivePage && setActivePage('resume');
                  setIsMenuOpen(false);
                }}
              >
                Resume
              </span>
              <span 
                className={`px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer text-xs sm:text-sm font-bold transition-colors ${
                  activePage === 'connect' ? 'text-neutral-900 dark:text-white bg-neutral-100/50 dark:bg-neutral-800/50' : 'text-neutral-600 dark:text-neutral-300'
                }`}
                onClick={() => {
                  setActivePage && setActivePage('connect');
                  setIsMenuOpen(false);
                }}
              >
                Connect
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Connect & Theme Toggle (Right Corner) */}
      <div className="flex-1 flex justify-end items-center gap-4 shrink-0 pointer-events-auto">
        
        {/* Theme Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="w-9 h-9 rounded-full border border-neutral-200/50 dark:border-white/10 bg-[#fafafa]/85 dark:bg-[#0a0a0a]/85 hover:bg-neutral-50 dark:hover:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-300 transition-colors cursor-pointer shadow-sm"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          <div className="relative w-4 h-4 flex items-center justify-center">
            {darkMode ? (
              /* Sun Icon */
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
            ) : (
              /* Moon Icon */
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </div>
        </button>

        {/* Connect Button */}
        <button
          onClick={() => setActivePage && setActivePage('connect')}
          className="px-4.5 py-2 rounded-full border border-neutral-200/50 dark:border-white/10 bg-[#fafafa]/85 dark:bg-[#0a0a0a]/85 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-800 dark:text-white font-sans text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
        >
          Connect <span className="text-xs">↗</span>
        </button>
      </div>

    </nav>
  );
}
