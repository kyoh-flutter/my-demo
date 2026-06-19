'use client';
import Link from 'next/link';
import type { Partner } from '@/lib/types';
import { DAY_LABEL, TIME_LABEL } from '@/lib/data';

interface Props {
  partner: Partner;
  animClass?: string;
}

function avgRating(p: Partner) {
  if (!p.reviews.length) return null;
  const sum = p.reviews.reduce((acc, r) =>
    acc + (r.belay + r.punctuality + r.communication + r.safety + r.wouldMatch) / 5, 0);
  return (sum / p.reviews.length).toFixed(1);
}

export default function PartnerCard({ partner: p, animClass = '' }: Props) {
  const avg = avgRating(p);
  const scheduleStr = p.schedules
    .slice(0, 2)
    .map((s) => `${DAY_LABEL[s.day]}·${TIME_LABEL[s.time]}`)
    .join(' / ');

  return (
    <Link href={`/partners/${p.id}`}>
      <article className={`mx-4 mb-3 bg-white rounded-[18px] p-4 flex gap-3 border border-[var(--border)] shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all ${animClass}`}>
        <div className="w-[68px] h-[88px] rounded-xl bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-[32px] shrink-0">
          {p.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-syne text-[15.5px] font-bold text-[var(--dark)] mb-0.5">{p.name}</p>
          <p className="text-[12.5px] text-[var(--muted)] mb-2">
            {p.level} · {p.styles.includes('outdoor') ? '아웃도어' : p.styles.includes('lead') ? '리드' : '볼더링'}
          </p>
          {avg && (
            <div className="flex items-center gap-1 mb-1.5">
              <span className="text-[var(--star)] text-xs">{'★'.repeat(Math.round(Number(avg)))}{'☆'.repeat(5 - Math.round(Number(avg)))}</span>
              <span className="text-[13px] font-semibold text-[var(--dark)]">{avg}</span>
              <span className="text-[11.5px] text-[var(--light)]">({p.reviews.length})</span>
            </div>
          )}
          <p className="text-xs text-[var(--muted)] mb-0.5">📍 {p.gym}</p>
          <p className="text-xs text-[var(--muted)]">📅 {scheduleStr || '일정 미설정'}</p>
          {p.certVerified && (
            <span className="inline-flex items-center gap-0.5 mt-2 px-2 py-0.5 bg-[var(--trust-bg)] text-[var(--trust)] rounded-lg text-[11px] font-semibold">
              ✓ 자격증 인증
            </span>
          )}
        </div>
        <div className="flex flex-col items-end justify-start pt-0.5">
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
            p.trustScore >= 90 ? 'bg-[var(--trust-bg)] text-[var(--trust)]' :
            p.trustScore >= 70 ? 'bg-orange-50 text-orange-600' :
            'bg-gray-100 text-gray-500'
          }`}>{p.trustScore}점</span>
        </div>
      </article>
    </Link>
  );
}
