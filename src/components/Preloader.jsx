import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// The counting sequence & the ms delay at which each number appears
const STEPS = [
  { n: 10,  at: 0    },
  { n: 20,  at: 120  },
  { n: 40,  at: 260  },
  { n: 60,  at: 430  },
  { n: 70,  at: 590  },
  { n: 80,  at: 750  },
  { n: 85,  at: 890  },
  { n: 89,  at: 1020 },
  { n: 90,  at: 1110 },
  { n: 91,  at: 1190 },
  { n: 92,  at: 1270 },
  { n: 97,  at: 1460 },
  { n: 100, at: 1720 },
];

// Timings after 100 appears
const NUM_EXIT_DELAY = 320;   // when the number starts sliding down
const BG_EXIT_DELAY  = 620;   // when the background starts fading (after number gone)
const DONE_DELAY     = 950;   // when to call onComplete

export default function Preloader({ onComplete }) {
  const [numIndex,    setNumIndex]    = useState(0);
  const [numExiting,  setNumExiting]  = useState(false); // number slides down
  const [bgExiting,   setBgExiting]   = useState(false); // bg fades away

  useEffect(() => {
    const timers = [];

    // Schedule each number
    STEPS.forEach(({ at }, i) => {
      if (i === 0) return;
      timers.push(setTimeout(() => setNumIndex(i), at));
    });

    const lastAt = STEPS[STEPS.length - 1].at;
    timers.push(setTimeout(() => setNumExiting(true),  lastAt + NUM_EXIT_DELAY));
    timers.push(setTimeout(() => setBgExiting(true),   lastAt + BG_EXIT_DELAY));
    timers.push(setTimeout(onComplete,                  lastAt + DONE_DELAY));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!bgExiting && (
        <motion.div
          key="preloader-bg"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fcfbfa] dark:bg-[#0d0d0f] overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
        >
          {/* Number: slides DOWN ~90px + fades when numExiting fires */}
          <AnimatePresence>
            {!numExiting && (
              <motion.span
                key="num"
                className="font-sans font-black tabular-nums leading-none select-none text-neutral-900 dark:text-white"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '-0.04em' }}
                /* no enter animation — just appear instantly */
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                /* exit: slide down from where it sits */
                exit={{ y: 90, opacity: 0, transition: { duration: 0.38, ease: [0.4, 0, 0.6, 1] } }}
              >
                {STEPS[numIndex].n}%
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
