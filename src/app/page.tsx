'use client';
import { useMemo } from 'react';
import { useBelayStore } from '@/lib/store';
import { PARTNERS } from '@/lib/data';
import PartnerCard from '@/components/PartnerCard';
import FilterBar from '@/components/FilterBar';
import TabBar from '@/components/TabBar';
import type { Partner } from '@/lib/types';

function matchesFilter(p: Partner, filters: ReturnType<typeof useBelayStore>['filters']): boolean {
  if (filters.city !== 'all' && p.city !== filters.city) return false;
  if (filters.level !== 'all') {
    const l = filters.level;
    if (l === '5.10' && !p.level.startsWith('5.10')) return false;
    if (l === '5.11' && !p.level.startsWith('5.11')) return false;
    if (l === '5.12이상') {
      const num = parseFloat(p.level.replace('5.', ''));
      if (num < 12) return false;
    }
  }
  if (filters.day !== 'all') {
    if (!p.schedules.some((s) => s.day === filters.day)) return false;
  }
  if (filters.style !== 'all' && !p.styles.includes(filters.style)) return false;
  return true;
}

export default function HomePage() {
  const { filters } = useBelayStore();

  const filtered = useMemo(() => {
    const f = PARTNERS.filter((p) => matchesFilter(p, filters));
    return [...f].sort((a, b) => b.trustScore - a.trustScore);
  }, [filters]);

  return (
    <div className="mobile-shell flex flex-col">
      {/* App bar */}
      <header className="sticky top-0 z-40 bg-[var(--bg)] pt-4 px-5 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center justify-between mb-3">
          <h1 className="font-syne text-[22px] font-extrabold tracking-tight text-[var(--dark)]">
            Be<span className="text-[var(--accent)]">lay</span>
          </h1>
          <div className="flex gap-2.5">
            <button className="w-9 h-9 rounded-full bg-[#F0EDE6] flex items-center justify-center text-base">🔔</button>
            <button className="w-9 h-9 rounded-full bg-[#F0EDE6] flex items-center justify-center text-base">👤</button>
          </div>
        </div>
        <FilterBar />
      </header>

      {/* List */}
      <main className="flex-1 pt-3 pb-2">
        <p className="px-5 pb-3 text-[13px] text-[var(--muted)]">
          <strong className="text-[var(--dark)]">{filtered.length}명</strong>의 파트너가 있어요
        </p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <span className="text-5xl">🔍</span>
            <p className="text-[var(--muted)] text-sm">조건에 맞는 파트너가 없어요</p>
            <p className="text-[var(--light)] text-xs">필터를 조정해 보세요</p>
          </div>
        ) : (
          filtered.map((p, i) => (
            <PartnerCard
              key={p.id}
              partner={p}
              animClass={`fade-up-${Math.min(i, 4)}`}
            />
          ))
        )}
      </main>

      <TabBar />
    </div>
  );
}
