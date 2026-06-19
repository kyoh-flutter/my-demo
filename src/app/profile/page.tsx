'use client';
import { ME, DAY_LABEL, TIME_LABEL } from '@/lib/data';
import { useBelayStore } from '@/lib/store';
import TabBar from '@/components/TabBar';

const SCORE_BREAKDOWN = [
  { label: '자격증 인증', score: 20, max: 20, color: '#16A34A' },
  { label: '매칭 완료 ×5', score: 15, max: 50, color: '#FF4E2B' },
  { label: '후기 가중 평균', score: 9,  max: 30, color: '#F59E0B' },
];

export default function ProfilePage() {
  const { matches } = useBelayStore();
  const completedCount = matches.filter(
    (m) => m.status === 'completed' && (m.senderId === 'me' || m.receiverId === 'me')
  ).length;

  const dynamicScore = Math.min(100,
    20 + // cert
    ME.matchCount * 5 + completedCount * 5 + // matches
    9 // review avg mock
  );

  return (
    <div className="mobile-shell flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[var(--bg)] px-5 pt-4 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center justify-between">
          <h1 className="font-syne text-[22px] font-extrabold text-[var(--dark)]">내 프로필</h1>
          <button className="text-[13px] text-[var(--muted)]">설정 ⚙</button>
        </div>
      </header>

      <main className="flex-1 py-5 pb-24 space-y-5">
        {/* Identity card */}
        <div className="mx-5 bg-white rounded-2xl border border-[var(--border)] p-5 flex gap-4 items-center fade-up">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#C8C0B4] flex items-center justify-center text-3xl shrink-0">
            {ME.emoji}
          </div>
          <div className="flex-1">
            <p className="font-syne text-[18px] font-extrabold text-[var(--dark)]">{ME.name}</p>
            <p className="text-[13px] text-[var(--muted)] mb-2">{ME.level} · {ME.city}</p>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[var(--trust-bg)] text-[var(--trust)] rounded-full text-[11px] font-semibold">
              ✓ 자격증 인증
            </span>
          </div>
        </div>

        {/* Trust score */}
        <div className="mx-5 bg-white rounded-2xl border border-[var(--border)] p-5 fade-up-1">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[12px] text-[var(--light)] mb-0.5">신뢰점수</p>
              <p className="font-syne text-[36px] font-extrabold text-[var(--dark)] leading-none">{dynamicScore}</p>
            </div>
            <div className="w-16 h-16 relative">
              <svg viewBox="0 0 36 36" className="rotate-[-90deg]">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F3F0E8" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#FF4E2B" strokeWidth="3"
                  strokeDasharray={`${dynamicScore} 100`} strokeLinecap="round" />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[var(--dark)]">{dynamicScore}</span>
            </div>
          </div>

          {/* Score breakdown */}
          <div className="space-y-3">
            {SCORE_BREAKDOWN.map(({ label, score, max, color }) => (
              <div key={label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] text-[var(--muted)]">{label}</span>
                  <span className="text-[12px] font-semibold" style={{ color }}>+{score}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg)] overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(score / max) * 100}%`, backgroundColor: color }} />
                </div>
              </div>
            ))}
          </div>

          <button className="mt-4 text-[12.5px] text-[var(--accent)] font-semibold">
            점수 올리는 방법 →
          </button>
        </div>

        {/* Climbing info */}
        <div className="mx-5 bg-white rounded-2xl border border-[var(--border)] p-5 fade-up-2">
          <h2 className="font-syne text-[14px] font-bold text-[var(--dark)] mb-3">등반 정보</h2>
          <div className="space-y-2.5 text-[13.5px]">
            <InfoRow label="레벨" value={ME.level} />
            <InfoRow label="스타일" value={ME.styles.map(s => s === 'lead' ? '리드' : s === 'outdoor' ? '아웃도어' : '볼더링').join(', ')} />
            <InfoRow label="주 활동" value={ME.gym} />
          </div>
        </div>

        {/* Schedule */}
        <div className="mx-5 bg-white rounded-2xl border border-[var(--border)] p-5 fade-up-3">
          <h2 className="font-syne text-[14px] font-bold text-[var(--dark)] mb-3">가능 일정</h2>
          <div className="space-y-2">
            {ME.schedules.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-[13.5px] text-[#374151]">
                <span className="text-[var(--trust)]">✅</span>
                {DAY_LABEL[s.day]}요일 {TIME_LABEL[s.time]}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mx-5 grid grid-cols-3 gap-3 fade-up-4">
          {[
            { n: ME.matchCount + completedCount, l: '총 매칭' },
            { n: '0', l: '받은 후기' },
            { n: '0', l: '보낸 후기' },
          ].map(({ n, l }) => (
            <div key={l} className="bg-white rounded-2xl border border-[var(--border)] p-3 text-center">
              <p className="font-syne text-[20px] font-extrabold text-[var(--dark)]">{n}</p>
              <p className="text-[11px] text-[var(--light)]">{l}</p>
            </div>
          ))}
        </div>
      </main>

      <TabBar />
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="text-[var(--dark)] font-medium">{value}</span>
    </div>
  );
}
