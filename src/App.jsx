import { useState, useEffect, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home2 from './components/Home2';
import Preloader from './components/Preloader';

const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));
const Projects = lazy(() => import('./components/Projects'));
const Resume = lazy(() => import('./components/Resume'));

// not in use 
// import About2 from './components/About2';
// import Home from './components/Home';
// ----

function App() {
  const [activePage, setActivePageState] = useState('home');
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const setActivePage = (page) => {
    setActivePageState(page);
  };

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', handleScroll);

    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage, loading]);

  const pageTransition = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 },
    transition: { type: "spring", stiffness: 120, damping: 18 }
  };

  return (
    <>
      {/* Scroll Progress Bar at the absolute top of the viewport */}
      <div
        className="fixed top-0 left-0 h-[4px] bg-gradient-to-r from-[#ce5670] via-[#ec4899] to-[#8b5cf6] z-50 transition-all duration-75 ease-out"
        style={{
          width: `${scrollProgress}%`,
          boxShadow: '0 1.5px 10px rgba(206, 86, 112, 0.45)'
        }}
      />

      {/* Preloader — sits above everything, unmounts itself after counting */}
      <AnimatePresence>
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen relative font-sans bg-[#fafafa] dark:bg-[#0a0a0a] text-neutral-800 dark:text-[#fafafa] transition-colors duration-300">

        {/* GLOBAL SKETCHY WIRES BACKGROUND */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            {/* Main wire looping across the screen */}
            <path
              d="M-50,220 C 250,120 450,380 750,180 C 1050,-20 1250,300 1500,200"
              stroke="currentColor"
              strokeWidth="1.2"
              className="text-neutral-400/35 dark:text-white/12"
              strokeDasharray="6 4"
            />
            <path
              d="M-10,380 C 350,450 700,220 1050,420 C 1250,520 1350,380 1480,300"
              stroke="currentColor"
              strokeWidth="1.0"
              className="text-neutral-400/25 dark:text-white/8"
            />
            <path
              d="M-100,600 C 200,720 500,480 850,620 C 1200,760 1350,550 1600,650"
              stroke="currentColor"
              strokeWidth="1.1"
              className="text-neutral-400/30 dark:text-white/10"
              strokeDasharray="5 5"
            />
            {/* Diagonal cross wire from top-left to bottom-right */}
            <path
              d="M-50,-50 C 250,550 1150,250 1490,850"
              stroke="currentColor"
              strokeWidth="1.0"
              className="text-neutral-400/20 dark:text-white/7"
              strokeDasharray="6 4"
            />
          </svg>
        </div>

        <motion.header
          className="w-full pt-4 z-40 fixed top-0 left-0 pointer-events-none"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: loading ? 0 : 1, y: loading ? -10 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Navbar activePage={activePage} setActivePage={setActivePage} />
        </motion.header>
        {!loading && (
          <motion.main
            className="relative overflow-x-hidden w-full z-10"
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={null}>
              <AnimatePresence mode="wait">
                {activePage === 'home' && (
                  <motion.div key="home" {...pageTransition}>
                    <Home2 activePage={activePage} setActivePage={setActivePage} />
                  </motion.div>
                )}
                {activePage === 'about' && (
                  <motion.div key="about" {...pageTransition}>
                    <About setActivePage={setActivePage} />
                  </motion.div>
                )}
                {activePage === 'projects' && (
                  <motion.div key="projects" {...pageTransition}>
                    <Projects setActivePage={setActivePage} />
                  </motion.div>
                )}
                {activePage === 'resume' && (
                  <motion.div key="resume" {...pageTransition}>
                    <Resume setActivePage={setActivePage} />
                  </motion.div>
                )}
                {activePage === 'connect' && (
                  <motion.div key="connect" {...pageTransition}>
                    <Contact activePage={activePage} setActivePage={setActivePage} />
                  </motion.div>
                )}
              </AnimatePresence>
            </Suspense>
          </motion.main>
        )}
      </div>
    </>
  )
}

export default App;