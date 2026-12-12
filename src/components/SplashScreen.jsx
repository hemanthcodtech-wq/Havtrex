import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasSeenSplash = sessionStorage.getItem('havtrex_splash_seen');

    if (prefersReducedMotion || hasSeenSplash) {
      onComplete?.();
      return;
    }

    setVisible(true);
    sessionStorage.setItem('havtrex_splash_seen', 'true');

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        onComplete?.();
      }, 450);
    }, 1500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071421] text-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Geometric H Monogram with intersecting strokes + teal connection line */}
            <svg
              width="76"
              height="76"
              viewBox="0 0 76 76"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-6"
              aria-hidden="true"
            >
              <motion.path
                d="M18 14V62"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <motion.path
                d="M58 14V62"
                stroke="#FFFFFF"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
              />
              <motion.path
                d="M18 38H58"
                stroke="#00B8A9"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.3, ease: 'easeInOut' }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="text-center"
            >
              <div className="font-heading text-3xl font-bold tracking-[0.22em] text-white sm:text-4xl">
                HAVTREX
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.75 }}
                className="mt-2.5 text-xs font-medium tracking-[0.18em] text-[#00B8A9] uppercase sm:text-sm"
              >
                Connecting Talent. Creating Possibilities.
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
