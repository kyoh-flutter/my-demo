'use client';
import { useBelayStore } from '@/lib/store';
import type { FilterCity, FilterLevel, FilterDay } from '@/lib/types';

const CITIES: { v: FilterCity; l: string }[] = [
  { v: 'all', l: '전체' },
  { v: '서울', l: '서울' },
  { v: '경기', l: '경기' },
  { v: '부산', l: '부산' },
];
const LEVELS: { v: FilterLevel; l: string }[] = [
  { v: 'all', l: '전체' },
  { v: '5.10', l: '5.10' },
  { v: '5.11', l: '5.11' },
  { v: '5.12이상', l: '5.12+' },
];
const DAYS: { v: FilterDay; l: string }[] = [
  { v: 'all', l: '전체' },
  { v: 'sat', l: '토요일' },
  { v: 'sun', l: '일요일' },
  { v: 'wed', l: '수요일' },
];

export default function FilterBar() {
  const { filters, setFilters } = useBelayStore();

  const chip = (active: boolean, onClick: () => void, label: string) => (
    <button
      key={label}
      onClick={onClick}
      className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12.5px] font-medium border transition-all ${
        active
          ? 'bg-[var(--dark)] text-white border-[var(--dark)]'
          : 'bg-white text-[#374151] border-[var(--border)]'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-2 pb-2">
      {/* City row */}
      <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar">
        {CITIES.map((c) => chip(filters.city === c.v, () => setFilters({ city: c.v }), c.l))}
      </div>
      {/* Level + Day row */}
      <div className="flex gap-2 px-4 overflow-x-auto no-scrollbar">
        {LEVELS.map((lv) => chip(filters.level === lv.v, () => setFilters({ level: lv.v }), lv.l))}
        <div className="w-px h-5 bg-[var(--border)] self-center shrink-0" />
        {DAYS.map((d) => chip(filters.day === d.v, () => setFilters({ day: d.v }), d.l))}
      </div>
    </div>
  );
}
