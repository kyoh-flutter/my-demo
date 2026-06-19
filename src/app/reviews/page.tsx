'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useBelayStore } from '@/lib/store';
import { PARTNERS, ME } from '@/lib/data';
import TabBar from '@/components/TabBar';

const REVIEW_ITEMS = [
  { key: 'belay',         label: '빌레이 실력' },
  { key: 'punctuality',   label: '시간 준수' },
  { key: 'communication', label: '의사소통' },
  { key: 'safety',        label: '안전 의식' },
  { key: 'wouldMatch',    label: '재매칭 의향' },
] as const;

type ReviewKey = (typeof REVIEW_ITEMS)[number]['key'];

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} onClick={() => onChange(n)} className="text-2xl transition-transform hover:scale-110">
          <span className={n <= value ? 'text-[var(--star)]' : 'text-gray-200'}>★</span>
        </button>
      ))}
    </div>
  );
}

function ReviewForm({ matchId, partnerId, onDone }: { matchId: string; partnerId: string; onDone: () => void }) {
  const { submitReview } = useBelayStore();
  const partner = partnerId === 'me' ? ME : PARTNERS.find((p) => p.id === partnerId);
  const [scores, setScores] = useState<Record<ReviewKey, number>>({
    belay: 0, punctuality: 0, communication: 0, safety: 0, wouldMatch: 0,
  });
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const allRated = Object.values(scores).every((v) => v > 0);

  const handleSubmit = () => {
    if (!allRated) return;
    submitReview({
      matchId,
      partnerId,
      partnerName: partner?.name ?? '',
      ...scores,
      comment,
    });
    setSubmitted(true);
    setTimeout(onDone, 1500);
  };

  if (submitted) {
    return (
      <div className="bg-[var(--trust-bg)] rounded-2xl p-6 text-center">
        <span className="text-4xl block mb-2">🎉</span>
        <p className="font-syne text-[15px] font-bold text-[var(--trust)]">후기가 등록됐어요!</p>
        <p className="text-[13px] text-[var(--trust)] mt-1">신뢰점수가 올랐어요 +5</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden">
      {/* Partner header */}
      <div className="flex items-center gap-3 p-4 border-b border-[var(--border)]">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-xl shrink-0">
          {partner?.emoji}
        </div>
        <div>
          <p className="font-syne text-[14px] font-bold text-[var(--dark)]">{partner?.name}님과의 등반</p>
          <p className="text-[12px] text-[var(--muted)]">후기를 남겨주세요</p>
        </div>
      </div>

      {/* Score items */}
      <div className="divide-y divide-[var(--border)]">
        {REVIEW_ITEMS.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between px-4 py-3">
            <span className="text-[13.5px] text-[#374151]">{label}</span>
            <StarPicker value={scores[key]} onChange={(v) => setScores((s) => ({ ...s, [key]: v }))} />
          </div>
        ))}
      </div>

      {/* Comment */}
      <div className="p-4">
        <label className="block text-[12.5px] font-semibold text-[var(--muted)] mb-2">한줄 코멘트 (선택)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={100}
          rows={2}
          placeholder="한 줄로 남겨주세요"
          className="w-full border border-[var(--border)] rounded-xl p-3 text-[13px] resize-none outline-none focus:border-[var(--accent)] transition-colors"
        />
        <p className="text-right text-[11px] text-[var(--light)]">{comment.length} / 100</p>
      </div>

      <div className="px-4 pb-4">
        <button onClick={handleSubmit} disabled={!allRated}
          className="w-full h-12 bg-[var(--accent)] disabled:bg-[var(--border)] disabled:text-[var(--light)] text-white rounded-2xl font-syne font-bold text-[15px] transition-colors">
          {allRated ? '후기 제출하기' : '모든 항목을 평가해 주세요'}
        </button>
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  const { matches } = useBelayStore();
  const [doneIds, setDoneIds] = useState<string[]>([]);

  // completed matches where I was a participant but haven't reviewed yet
  const toReview = matches.filter(
    (m) =>
      m.status === 'completed' &&
      !doneIds.includes(m.id)
  );

  const getPartnerId = (m: typeof matches[0]) =>
    m.senderId === 'me' ? m.receiverId : m.senderId;

  return (
    <div className="mobile-shell flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[var(--bg)] px-5 pt-4 pb-3 border-b border-[var(--border)]">
        <h1 className="font-syne text-[22px] font-extrabold text-[var(--dark)]">후기</h1>
      </header>

      <main className="flex-1 px-5 py-4 space-y-4 pb-24">
        {toReview.length === 0 ? (
          <div className="flex flex-col items-center py-16 gap-3">
            <span className="text-5xl">⭐</span>
            <p className="text-[var(--muted)] text-sm">작성할 후기가 없어요</p>
            <p className="text-[11px] text-[var(--light)] text-center">등반을 완료하면 후기를 남길 수 있어요</p>
            <Link href="/match" className="mt-2 text-[var(--accent)] text-[13px] font-semibold">매칭 탭으로 →</Link>
          </div>
        ) : (
          toReview.map((m) => (
            <ReviewForm
              key={m.id}
              matchId={m.id}
              partnerId={getPartnerId(m)}
              onDone={() => setDoneIds((d) => [...d, m.id])}
            />
          ))
        )}
      </main>

      <TabBar />
    </div>
  );
}
