'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const lines = [
  {
    text: 'Aarish Interiors',
    delay: 0.15,
    className: 'text-4xl md:text-6xl text-white font-serif tracking-widest uppercase mb-3',
  },
  {
    text: 'Crafting Timeless Luxury Interiors',
    delay: 0.75,
    className: 'text-xs md:text-sm text-primary tracking-[0.3em] uppercase mb-3',
  },
  {
    text: 'Bespoke Homes • Modular Kitchens • Turnkey Execution',
    delay: 1.35,
    className: 'text-xs md:text-sm text-white/80 font-light tracking-wider mb-2',
  },
  {
    text: 'Hyderabad, Telangana',
    delay: 1.95,
    className: 'text-[11px] md:text-xs text-white/55 tracking-[0.25em] uppercase mb-6',
  },
];

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = 'auto';
    }, 3200);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100000] bg-darkGreen flex items-center justify-center flex-col px-4 text-center"
        >
          {lines.map((line) => (
            <div key={line.text} className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: line.delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={line.className}
              >
                {line.text}
              </motion.p>
            </div>
          ))}

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '220px', opacity: 1 }}
            transition={{ delay: 0.4, duration: 2.5, ease: 'easeInOut' }}
            className="h-[2px] bg-primary relative overflow-hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="absolute inset-0 bg-white/50"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
