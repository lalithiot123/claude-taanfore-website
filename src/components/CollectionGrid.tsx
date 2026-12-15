'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import PaintingCard from './PaintingCard';
import type { Painting } from '@/lib/types';

export default function CollectionGrid({ paintings }: { paintings: Painting[] }) {
  const [active, setActive] = useState('All');
  const categories = useMemo(() => ['All', ...Array.from(new Set(paintings.map((p) => p.category)))], [paintings]);
  const shown = active === 'All' ? paintings : paintings.filter((p) => p.category === active);

  return (
    <>
      {categories.length > 2 && (
        <div className="filters" role="group" aria-label="Filter paintings by category">
          {categories.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={active === c} onClick={() => setActive(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <PaintingCard painting={p} priority={i < 2} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {shown.length === 0 && <p className="empty">No paintings in this category yet.</p>}
    </>
  );
}
