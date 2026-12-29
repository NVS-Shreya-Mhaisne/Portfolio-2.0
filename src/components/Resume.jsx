import { motion, AnimatePresence } from 'framer-motion';
import resumePDF from '../assests/Shreya_Mhaisne (4).pdf';
import resumePreview from '../assests/resume-preview.png';

import { useState } from 'react';

const DownloadIcon = ({ isHovered }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      className="w-5 h-5 fill-none stroke-current" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      {/* Downward arrow path (shaft) */}
      <motion.path 
        d="M12 4v11" 
        animate={isHovered ? {
          y: [0, 4, -4, 0],
          opacity: [1, 0, 0, 1]
        } : { y: 0, opacity: 1 }}
        transition={isHovered ? {
          times: [0, 0.4, 0.45, 0.85],
          duration: 0.9,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 0.1
        } : { duration: 0.2 }}
      />
      {/* Downward arrow path (head) */}
      <motion.path 
        d="m8 11 4 4 4-4" 
        animate={isHovered ? {
          y: [0, 4, -4, 0],
          opacity: [1, 0, 0, 1]
        } : { y: 0, opacity: 1 }}
        transition={isHovered ? {
          times: [0, 0.4, 0.45, 0.85],
          duration: 0.9,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 0.1
        } : { duration: 0.2 }}
      />
      {/* Premium curved bottom tray */}
      <motion.path 
        d="M20 16.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5" 
        animate={isHovered ? {
          y: [0, 1, 0],
          scaleX: [1, 1.05, 1]
        } : { y: 0, scaleX: 1 }}
        transition={{
          duration: 0.9,
          ease: "easeInOut",
          repeat: isHovered ? Infinity : 0,
          repeatDelay: 0.1
        }}
      />
    </svg>
  );
};

export default function Resume({ setActivePage }) {
  const [isDownloadHovered, setIsDownloadHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Shreya_Mhaisne_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center text-neutral-800 dark:text-[#fafafa] transition-colors duration-300 select-none">

      {/* Back Button – fixed top-left */}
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

      {/* Hero Header */}
      <motion.div
        className="w-full max-w-3xl mx-auto flex flex-col items-center text-center px-6 pt-36 md:pt-44 pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 16, delay: 0.1 }}
      >
        {/* Category Badge */}
        <div className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400 font-sans text-xs sm:text-sm font-bold tracking-widest uppercase mb-5">
          <span className="text-blue-500 text-sm select-none">✦</span>
          <span>RESUME</span>
        </div>

        {/* Hero Heading */}
        <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white lowercase leading-[1.08] mb-6">
          oh sure, let's keep it formal
        </h1>

        {/* Sub Text */}
        <p className="font-sans text-sm sm:text-base text-neutral-500 dark:text-neutral-400 font-light max-w-sm leading-relaxed mb-10">
          For recruiters, hiring managers, and anyone who prefers the short version.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          {/* View Button */}
          <motion.button
            onClick={() => setShowPreview((prev) => !prev)}
            className="flex items-center gap-3 border border-neutral-200 dark:border-white/10 bg-[#fafafa]/90 dark:bg-[#0a0a0a]/90 text-neutral-800 dark:text-neutral-200 px-6 py-3.5 rounded-full font-sans text-sm font-bold shadow-sm hover:shadow-md hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-200 cursor-pointer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <span className="w-8 h-8 rounded-full border border-neutral-200 dark:border-white/10 flex items-center justify-center shrink-0 text-neutral-500 dark:text-neutral-400">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
              </svg>
            </span>
            {showPreview ? 'Hide Resume' : 'View Resume'}
          </motion.button>

          {/* Download Button */}
          <motion.button
            onClick={handleDownload}
            onMouseEnter={() => setIsDownloadHovered(true)}
            onMouseLeave={() => setIsDownloadHovered(false)}
            className="flex items-center gap-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-3.5 rounded-full font-sans text-sm font-bold shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          >
            <span className="w-8 h-8 rounded-full bg-white/10 dark:bg-black/10 flex items-center justify-center shrink-0">
              <DownloadIcon isHovered={isDownloadHovered} />
            </span>
            Download
          </motion.button>
        </div>
      </motion.div>

      {/* Resume Preview Screenshot */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            className="w-full max-w-4xl mx-auto px-6 pb-24"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 80, damping: 18 }}
          >
            <div className="rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-white/10 bg-white shadow-xl dark:shadow-2xl">
              <img
                src={resumePreview}
                alt="Shreya Mhaisne Resume Preview"
                className="w-full h-auto block"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
