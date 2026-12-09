import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COUNT_DURATION = 2000; // ms for smooth 1 -> 100 count
const HOLD_AT_100 = 250;     // pause briefly on 100% before exiting
const COMPLETE_DELAY = 320;  // let number exit before fading backdrop

const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(1);
  const [numExiting, setNumExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let rafId = null;
    const timers = [];
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / COUNT_DURATION, 1);
      const eased = easeInOutSine(progress);
      const nextCount = Math.min(100, Math.max(1, Math.round(1 + eased * 99)));

      setCount((prev) => (prev !== nextCount ? nextCount : prev));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        timers.push(
          setTimeout(() => {
            setNumExiting(true);
          }, HOLD_AT_100)
        );
        timers.push(
          setTimeout(() => {
            onCompleteRef.current?.();
          }, HOLD_AT_100 + COMPLETE_DELAY)
        );
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <motion.div
      key="preloader-bg"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#fafafa] dark:bg-[#0a0a0a] overflow-hidden"
      initial={{ y: 0 }}
      exit={{
        y: '-100%',
        pointerEvents: 'none',
        transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <AnimatePresence>
        {!numExiting && (
          <motion.div
            key="counter-wrap"
            className="flex flex-col items-center"
            initial={{ y: 14, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              y: -24,
              opacity: 0,
              transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <span
              className="font-sans font-black tabular-nums leading-none select-none text-neutral-900 dark:text-white"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', letterSpacing: '-0.04em' }}
            >
              {count}%
            </span>
            <div className="w-36 sm:w-44 h-[2px] rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden mt-4">
              <div
                className="h-full w-full bg-[#ce5670] origin-left"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
