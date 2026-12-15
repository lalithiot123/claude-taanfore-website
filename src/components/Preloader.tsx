'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

/** Short branded loading transition, shown once per browser session. */
export default function Preloader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('jarts-intro') === '1';
      sessionStorage.setItem('jarts-intro', '1');
    } catch {}
    if (seen) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Loading J Arts"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="preloader__inner">
            <svg className="preloader__mark" viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="pl" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f6e7b8" />
                  <stop offset="1" stopColor="#9a741f" />
                </linearGradient>
              </defs>
              <path className="preloader__ring" d="M18 92V48C18 24 34 10 50 8c16 2 32 16 32 40v44" stroke="url(#pl)" strokeWidth="2.5" />
              <circle cx="50" cy="52" r="8" fill="url(#pl)" />
            </svg>
            <span className="preloader__word gold-text">J ARTS</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
