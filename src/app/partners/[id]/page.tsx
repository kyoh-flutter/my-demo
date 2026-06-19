'use client';
import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PARTNERS, DAY_LABEL, TIME_LABEL } from '@/lib/data';
import { useBelayStore } from '@/lib/store';
import TabBar from '@/components/TabBar';

function avg(nums: number[]) {
  return nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : null;
}

export default function PartnerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const partner = PARTNERS.find((p) => p.id === id);
  if (!partner) notFound();

  const { sentRequestIds } = useBelayStore();
  const alreadySent = sentRequestIds.includes(id);

  const avgRating = partner.reviews.length
    ? avg(partner.reviews.map((r) => (r.belay + r.punctuality + r.communication + r.safety + r.wouldMatch) / 5))
    : null;

  return (
    <div className="mobile-shell flex flex-col">
      {/* Back bar */}
      <header className="sticky top-0 z-40 bg-[var(--bg)] flex items-center justify-between px-5 pt-4 pb-3">
        <Link href="/" className="w-9 h-9 rounded-full bg-[#F0EDE6] flex items-center justify-center text-base">←</Link>
        <button className="text-[12.5px] text-[var(--light)] px-2 py-1">신고</button>
      </header>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Hero */}
        <div className="w-full h-[220px] bg-gradient-to-br from-[#E8E4DC] to-[#C8C0B4] flex items-center justify-center text-[90px] relative">
          {partner.emoji}
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        </div>

        {/* Identity */}
        <div className="px-5 pt-3 fade-up">
          <h1 className="font-syne text-[27px] font-extrabold tracking-tight text-[var(--dark)] mb-1">{partner.name}</h1>
          <p className="text-[13.5px] text-[var(--muted)] mb-3">{partner.level} · {partner.gym}</p>
          <div className="flex gap-2 flex-wrap mb-5">
            {partner.certVerified && (
              <span className="flex items-center gap-1 px-3 py-1 bg-[var(--trust-bg)] text-[var(--trust)] rounded-full text-[12px] font-semibold">✓ 자격증 인증</span>
            )}
            <span className="flex items-center gap-1 px-3 py-1 bg-[#FFF4F2] text-[var(--accent)] rounded-full text-[12px] font-semibold">신뢰 {partner.trustScore}점</span>
          </div>
        </div>

        {/* Trust stats */}
        <div className="mx-5 mb-5 bg-white rounded-2xl border border-[var(--border)] grid grid-cols-3 fade-up-1">
          {[
            { n: partner.matchCount, l: '매칭 완료' },
            { n: avgRating ?? '–', l: '후기 평균' },
            { n: partner.certVerified ? '✓' : '–', l: '자격증' },
          ].map(({ n, l }, i) => (
            <div key={i} className={`flex flex-col items-center py-4 gap-1 ${i < 2 ? 'border-r border-[var(--border)]' : ''}`}>
              <span className="font-syne text-[22px] font-extrabold text-[var(--dark)]">{n}</span>
              <span className="text-[11px] text-[var(--light)]">{l}</span>
            </div>
          ))}
        </div>

        {/* Schedule */}
        <section className="px-5 mb-5 fade-up-2">
          <h2 className="font-syne text-[14.5px] font-bold text-[var(--dark)] mb-3">가능 일정</h2>
          <div className="bg-white rounded-2xl border border-[var(--border)] divide-y divide-[#F3F0E8] overflow-hidden">
            {partner.schedules.map((s, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 text-[13.5px] text-[#374151]">
                <span className="text-[var(--trust)]">✅</span>
                {DAY_LABEL[s.day]}요일 {TIME_LABEL[s.time]}
              </div>
            ))}
          </div>
        </section>

        {/* Bio */}
        {partner.bio && (
          <section className="px-5 mb-5 fade-up-3">
            <h2 className="font-syne text-[14.5px] font-bold text-[var(--dark)] mb-2">소개</h2>
            <p className="text-[13.5px] text-[#374151] leading-relaxed bg-white rounded-2xl border border-[var(--border)] p-4">{partner.bio}</p>
          </section>
        )}

        {/* Reviews */}
        <section className="px-5 mb-5 fade-up-4">
          <h2 className="font-syne text-[14.5px] font-bold text-[var(--dark)] mb-3">후기 ({partner.reviews.length})</h2>
          {partner.reviews.length === 0 ? (
            <p className="text-[13px] text-[var(--light)] bg-white rounded-2xl border border-[var(--border)] p-4 text-center">아직 후기가 없어요</p>
          ) : (
            <div className="space-y-2">
              {partner.reviews.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl border border-[var(--border)] p-4">
                  <p className="text-[13px] text-[#374151] leading-relaxed mb-2">"{r.comment}"</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] text-[var(--light)]">{r.authorName}</span>
                    <span className="text-[11.5px] text-[var(--star)]">
                      {'★'.repeat(Math.round((r.belay + r.punctuality + r.communication + r.safety + r.wouldMatch) / 5))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto px-5 pb-6 pt-3 bg-gradient-to-t from-[var(--bg)] to-transparent">
        {alreadySent ? (
          <button disabled className="w-full h-[52px] bg-[var(--border)] text-[var(--light)] rounded-[14px] font-syne text-[16px] font-bold">요청 대기 중...</button>
        ) : (
          <Link href={`/partners/${id}/request`}
            className="flex items-center justify-center gap-2 w-full h-[52px] bg-[var(--accent)] text-white rounded-[14px] font-syne text-[16px] font-bold hover:bg-[var(--accent-dark)] transition-colors">
            매칭 요청하기 🧗
          </Link>
        )}
      </div>

      <TabBar />
    </div>
  );
}
