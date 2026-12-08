import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CollectibleCategory, ItemCondition } from '../types';
import { fmt } from '../i18n/translations';
import {
  RotateCcw,
  ArrowUpDown,
  Filter,
  Sparkles,
  MapPin,
  Palette,
  Smartphone,
  Laptop,
  Car,
  Home,
  Shirt,
  Armchair,
  Wheat,
  BookOpen,
  Briefcase,
  X,
  Layers,
  ArrowLeftRight,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { CATEGORIES_WITH_SUBCATEGORIES } from '../data/categoriesData';
import { ETHIOPIAN_CITIES } from '../data/citiesData';
import { CustomDropdown } from './CustomDropdown';
import { CATEGORY_ART } from './CategoryArt';

const cityOptionsBase = [
  ...ETHIOPIAN_CITIES.filter((c) => c.id !== 'all').map((c) => ({
    value: c.id, // ids are the plain city names used for matching (e.g. "Adama", not "Adama (Nazret)")
    label: c.name,
    sublabel: `${c.amharic} (${c.region})`,
  })),
];

const CONDITION_VALUES: ItemCondition[] = ['Brand New', 'Like New', 'Used - Excellent', 'Used - Good', 'Refurbished'];

const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  Sparkles,
  Palette,
  Smartphone,
  Laptop,
  Car,
  Home,
  Shirt,
  Armchair,
  Wheat,
  BookOpen,
  Briefcase,
};

/** Price range popover: min/max inputs plus one-tap presets. */
const PriceFilter: React.FC = () => {
  const { filters, setFilters, formatPrice, t } = useMarketplace();
  const [open, setOpen] = React.useState(false);
  const [min, setMin] = React.useState('');
  const [max, setMax] = React.useState('');
  const ref = React.useRef<HTMLDivElement>(null);
  const active = filters.minPrice > 0 || filters.maxPrice > 0;

  React.useEffect(() => {
    if (open) {
      setMin(filters.minPrice > 0 ? String(filters.minPrice) : '');
      setMax(filters.maxPrice > 0 ? String(filters.maxPrice) : '');
    }
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const apply = (lo: number, hi: number) => {
    const a = Math.max(0, lo || 0);
    const b = Math.max(0, hi || 0);
    setFilters((prev) => ({ ...prev, minPrice: b > 0 && a > b ? b : a, maxPrice: b > 0 && a > b ? a : b }));
    setOpen(false);
  };

  const label = active
    ? filters.minPrice > 0 && filters.maxPrice > 0
      ? `${formatPrice(filters.minPrice)} – ${formatPrice(filters.maxPrice)}`
      : filters.minPrice > 0
      ? `${formatPrice(filters.minPrice)}+`
      : fmt(t.fbar.upTo, { price: formatPrice(filters.maxPrice) })
    : t.fbar.price;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`h-9 px-3 text-xs rounded-full font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
          active
            ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#d4a373] dark:text-[#1e130c] dark:border-[#d4a373]'
            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 dark:bg-[#1a1009] dark:text-[#c4b19f] dark:border-[#382214]'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {open && (
        <div role="dialog" aria-label={t.fbar.price} className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-full sm:mt-2 sm:w-72 rounded-2xl border border-slate-200 dark:border-[#473020] bg-white dark:bg-[#251810] shadow-xl p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <label className="text-[11px] font-semibold text-slate-500 dark:text-[#a8907f]">
              {t.fbar.min}
              <input
                id="price-min"
                type="number"
                inputMode="numeric"
                min={0}
                value={min}
                onChange={(e) => setMin(e.target.value)}
                placeholder="0"
                className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-[#473020] bg-slate-50 dark:bg-[#1a1009] text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:border-[#1b5e20]"
              />
            </label>
            <label className="text-[11px] font-semibold text-slate-500 dark:text-[#a8907f]">
              {t.fbar.max}
              <input
                id="price-max"
                type="number"
                inputMode="numeric"
                min={0}
                value={max}
                onChange={(e) => setMax(e.target.value)}
                placeholder="∞"
                className="mt-1 w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-[#473020] bg-slate-50 dark:bg-[#1a1009] text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:border-[#1b5e20]"
              />
            </label>
          </div>

          <div>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-[#a8907f]">{t.fbar.presets}</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[15000, 35000, 75000, 150000, 500000].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => apply(0, v)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium border border-slate-200 dark:border-[#473020] text-slate-700 dark:text-[#e4d4c4] hover:bg-slate-100 dark:hover:bg-[#382214] cursor-pointer tabular-nums"
                >
                  {fmt(t.fbar.upTo, { price: formatPrice(v) })}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <button type="button" onClick={() => apply(0, 0)} className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-[#a8907f] dark:hover:text-white cursor-pointer">
              {t.fbar.clear}
            </button>
            <button type="button" onClick={() => apply(Number(min), Number(max))} className="h-9 px-4 rounded-full bg-[#1b5e20] hover:bg-[#25732b] dark:bg-[#d4a373] dark:text-[#1e130c] text-white text-xs font-bold cursor-pointer">
              {t.fbar.apply}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const FilterBar: React.FC = () => {
  const {
    filters,
    setFilters,
    resetFilters,
    collectibles,
    setIsMobileCategoriesOpen,
    t,
    language,
  } = useMarketplace();

  const handleCategoryClick = (category: CollectibleCategory) => {
    setFilters((prev) => ({ ...prev, category, subcategory: 'all' }));
  };

  const handleSubcategoryClick = (subId: string) => {
    setFilters((prev) => ({ ...prev, subcategory: subId }));
  };

  const cityFilterOptions = [{ value: 'all', label: t.filters.allCities }, ...cityOptionsBase];
  const conditionFilterOptions = [
    { value: 'all', label: t.filters.allConditions },
    ...CONDITION_VALUES.map((c) => ({ value: c, label: t.conditions[c] })),
  ];
  const sortFilterOptions = [
    { value: 'latest', label: t.filters.sortLatest },
    { value: 'price-asc', label: t.filters.sortPriceAsc },
    { value: 'price-desc', label: t.filters.sortPriceDesc },
    { value: 'most-popular', label: t.filters.sortPopular },
  ];
  const categoryName = (id: CollectibleCategory) => t.categoryNames[id] || id;

  const activeCategoryDef = CATEGORIES_WITH_SUBCATEGORIES.find(
    (c) => c.id === filters.category
  );

  const activeSubcategoryDef = activeCategoryDef?.subcategories.find(
    (s) => s.id === filters.subcategory
  );

  // Compute category item counts for live badge feedback
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = { all: collectibles.length };
    for (const item of collectibles) {
      counts[item.category] = (counts[item.category] || 0) + 1;
      if (item.subcategory) {
        counts[`sub_${item.subcategory}`] = (counts[`sub_${item.subcategory}`] || 0) + 1;
      }
    }
    return counts;
  }, [collectibles]);

  const hasActiveFilters =
    filters.maxPrice > 0 ||
    filters.minPrice > 0 ||
    filters.category !== 'all' ||
    filters.subcategory !== 'all' ||
    filters.condition !== 'all' ||
    (filters.city && filters.city !== 'all' && filters.city !== 'All Ethiopia') ||
    filters.openToTradeOnly ||
    filters.verifiedSellersOnly ||
    Boolean(filters.searchQuery);

  return (
    <div className="bg-white dark:bg-[#1a1009] border-b border-slate-200 dark:border-[#2d1c12] py-2.5 sm:py-3 sticky top-18 z-30 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {/* Row 1: categories — compact chips, one line, scrolls on small screens */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMobileCategoriesOpen(true)}
            className="shrink-0 h-9 px-3 text-xs font-semibold rounded-full flex items-center gap-1.5 border border-slate-200 dark:border-[#473020] text-slate-700 dark:text-[#e4d4c4] bg-white dark:bg-[#1a1009] hover:bg-slate-50 dark:hover:bg-[#251810] cursor-pointer"
            title={t.filters.browseAll}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.filters.browseAll}</span>
          </button>

          <div
            role="tablist"
            aria-label={t.filters.browseAll}
            className="flex items-center gap-1.5 overflow-x-auto scrollbar-none scroll-smooth min-w-0 flex-1 [mask-image:linear-gradient(to_right,black_94%,transparent)]"
          >
            {CATEGORIES_WITH_SUBCATEGORIES.map((cat) => {
              const isActive = filters.category === cat.id;
              const art = CATEGORY_ART[cat.id];
              const Icon = art.Icon;
              const count = categoryCounts[cat.id] || 0;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`shrink-0 h-9 pl-1.5 pr-3 rounded-full flex items-center gap-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#d4a373] dark:text-[#1e130c] dark:border-[#d4a373]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 dark:bg-[#1a1009] dark:text-[#e4d4c4] dark:border-[#382214] dark:hover:border-[#5a3a24]'
                  }`}
                >
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full"
                    style={{ background: `linear-gradient(135deg, ${art.from}, ${art.to})` }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: art.accent }} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>{categoryName(cat.id)}</span>
                  {count > 0 && <span className={`tabular-nums text-[11px] ${isActive ? 'opacity-70' : 'text-slate-400 dark:text-[#a8907f]'}`}>{count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: filters toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-[150px]">
            <CustomDropdown
              value={filters.city || 'all'}
              onChange={(val) => setFilters((prev) => ({ ...prev, city: val }))}
              options={cityFilterOptions}
              icon={MapPin}
              size="sm"
              searchable={true}
            />
          </div>
          <div className="w-[150px]">
            <CustomDropdown
              value={filters.condition}
              onChange={(val) => setFilters((prev) => ({ ...prev, condition: val }))}
              options={conditionFilterOptions}
              size="sm"
            />
          </div>

          <PriceFilter />

          <button
            onClick={() => setFilters((prev) => ({ ...prev, openToTradeOnly: !prev.openToTradeOnly }))}
            aria-pressed={filters.openToTradeOnly}
            className={`h-9 px-3 text-xs rounded-full font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              filters.openToTradeOnly
                ? 'bg-emerald-50 text-emerald-800 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 dark:bg-[#1a1009] dark:text-[#c4b19f] dark:border-[#382214]'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.openToSwaps}</span>
          </button>

          <button
            onClick={() => setFilters((prev) => ({ ...prev, verifiedSellersOnly: !prev.verifiedSellersOnly }))}
            aria-pressed={filters.verifiedSellersOnly}
            className={`h-9 px-3 text-xs rounded-full font-semibold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              filters.verifiedSellersOnly
                ? 'bg-emerald-50 text-emerald-800 border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 dark:bg-[#1a1009] dark:text-[#c4b19f] dark:border-[#382214]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.fbar.verified}</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="h-9 px-3 text-xs rounded-full font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.filters.reset}</span>
            </button>
          )}

          <div className="ml-auto flex items-center gap-2">
            <div className="w-[170px]">
              <CustomDropdown
                value={filters.sortBy}
                onChange={(val) => setFilters((prev) => ({ ...prev, sortBy: val as any }))}
                options={sortFilterOptions}
                icon={ArrowUpDown}
                size="sm"
              />
            </div>
          </div>
        </div>

        {/* SUBCATEGORIES STRIP: Highly Polished, Sleek Ribbon with Native Ethio Context */}
        {activeCategoryDef && activeCategoryDef.subcategories.length > 0 && (
          <div className="bg-slate-50/90 dark:bg-[#1a1009]/90 border border-slate-200/80 dark:border-[#382214] rounded-2xl p-2.5 transition-all animate-fadeIn">
            <div className="flex items-center justify-between gap-2 mb-2 px-1">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-[#1b5e20] dark:text-[#c5a059]" />
                  <span>{fmt(t.filters.subcategories, { name: categoryName(activeCategoryDef.id) })}</span>
                </span>
                {language !== 'am' && (
                  <span className="text-[11px] font-serif text-slate-500 dark:text-[#a8907f]">
                    ({activeCategoryDef.amharic})
                  </span>
                )}
              </div>

              {filters.subcategory && filters.subcategory !== 'all' && (
                <button
                  onClick={() => handleSubcategoryClick('all')}
                  className="text-[11px] text-emerald-700 dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <span>{fmt(t.filters.showAll, { name: categoryName(activeCategoryDef.id) })}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
              {/* All in Category Chip */}
              <button
                onClick={() => handleSubcategoryClick('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-all cursor-pointer shrink-0 border flex items-center gap-1.5 ${
                  !filters.subcategory || filters.subcategory === 'all'
                    ? 'bg-slate-900 text-white dark:bg-amber-400 dark:text-slate-950 border-slate-900 dark:border-amber-400 font-bold shadow-xs'
                    : 'bg-white text-slate-700 dark:bg-[#251810] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#2d1c12] border-slate-200 dark:border-[#473020]'
                }`}
              >
                <span>{fmt(t.filters.showAll, { name: categoryName(activeCategoryDef.id) })}</span>
                <span className="text-[10px] opacity-70 font-mono">
                  ({categoryCounts[activeCategoryDef.id] || 0})
                </span>
              </button>

              {/* Subcategory Chips */}
              {activeCategoryDef.subcategories.map((sub) => {
                const isSubActive = filters.subcategory === sub.id;
                const subCount = categoryCounts[`sub_${sub.id}`] || 0;

                return (
                  <button
                    key={sub.id}
                    onClick={() => handleSubcategoryClick(sub.id)}
                    className={`group px-3 py-1.5 text-xs font-medium rounded-xl whitespace-nowrap transition-all cursor-pointer shrink-0 border flex items-center gap-1.5 ${
                      isSubActive
                        ? 'bg-[#1b5e20] text-white dark:bg-[#c5a059] dark:text-[#1e130c] border-[#1b5e20] dark:border-[#c5a059] font-bold shadow-xs'
                        : 'bg-white text-slate-700 dark:bg-[#251810] dark:text-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-[#2d1c12] dark:hover:text-white border-slate-200 dark:border-[#473020]'
                    }`}
                    title={`${sub.name} (${sub.amharic})`}
                  >
                    <span>{sub.name}</span>
                    <span
                      className={`text-[10px] font-serif opacity-75 hidden sm:inline ${
                        isSubActive ? 'text-emerald-100 dark:text-amber-950' : 'text-slate-400'
                      }`}
                    >
                      · {sub.amharic}
                    </span>
                    {subCount > 0 && (
                      <span
                        className={`text-[9px] font-mono px-1 py-0.2 rounded font-bold ${
                          isSubActive
                            ? 'bg-white/20 text-white dark:bg-black/20 dark:text-[#1e130c]'
                            : 'bg-slate-100 text-slate-500 dark:bg-[#382214] dark:text-slate-400'
                        }`}
                      >
                        {subCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
