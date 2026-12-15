'use client';

import { useMemo, useState } from 'react';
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
      <div className="grid" key={active}>
        {shown.map((p, i) => (
          <div key={p.id} className="grid-in" style={{ animationDelay: `${Math.min(i, 6) * 0.05}s` }}>
            <PaintingCard painting={p} priority={i < 2} />
          </div>
        ))}
      </div>
      {shown.length === 0 && <p className="empty">No paintings in this category yet.</p>}
    </>
  );
}
