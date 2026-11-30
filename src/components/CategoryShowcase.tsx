import React, { useMemo } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CATEGORIES_WITH_SUBCATEGORIES } from '../data/categoriesData';
import { CATEGORY_ART } from './CategoryArt';

/** Illustrated "shop by category" tiles shown under the hero. */
export const CategoryShowcase: React.FC = () => {
  const { collectibles, filters, setFilters, t } = useMarketplace();

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const item of collectibles) c[item.category] = (c[item.category] || 0) + 1;
    return c;
  }, [collectibles]);

  const select = (id: (typeof CATEGORIES_WITH_SUBCATEGORIES)[number]['id']) => {
    setFilters((prev) => ({ ...prev, category: prev.category === id ? 'all' : id, subcategory: 'all' }));
    document.getElementById('marketplace-feed-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cats = CATEGORIES_WITH_SUBCATEGORIES.filter((c) => c.id !== 'all');

  return (
    <section aria-label={t.filters.browseAll} className="bg-white dark:bg-[#1a1009] border-b border-slate-200 dark:border-[#382214]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <ul className="flex gap-3 overflow-x-auto pb-1 snap-x scrollbar-none lg:grid lg:grid-cols-5 xl:grid-cols-10 lg:overflow-visible">
          {cats.map((cat) => {
            const art = CATEGORY_ART[cat.id];
            const Icon = art.Icon;
            const active = filters.category === cat.id;
            return (
              <li key={cat.id} className="snap-start shrink-0 w-[104px] lg:w-auto">
                <button
                  type="button"
                  onClick={() => select(cat.id)}
                  aria-pressed={active}
                  className={`group w-full flex flex-col items-center gap-2 rounded-2xl p-2 cursor-pointer transition-colors ${
                    active ? 'bg-emerald-50 dark:bg-[#2d1c12]' : 'hover:bg-slate-50 dark:hover:bg-[#251810]'
                  }`}
                >
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm transition-transform group-hover:-translate-y-0.5 ${
                      active ? 'ring-2 ring-[#1b5e20] dark:ring-[#d4a373] ring-offset-2 ring-offset-white dark:ring-offset-[#1a1009]' : ''
                    }`}
                    style={{ background: `linear-gradient(135deg, ${art.from}, ${art.to})` }}
                  >
                    <Icon className="h-7 w-7" style={{ color: art.accent }} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="text-[12px] font-semibold leading-tight text-center text-slate-800 dark:text-[#f3ddc9] line-clamp-2 min-h-[2.1em]">
                    {t.categoryNames[cat.id] || cat.name}
                  </span>
                  <span className="text-[11px] tabular-nums text-slate-500 dark:text-[#a8907f]">{counts[cat.id] ? counts[cat.id] : "\u00a0"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
