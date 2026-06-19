'use client';
import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PARTNERS } from '@/lib/data';
import { useBelayStore } from '@/lib/store';
import { notFound } from 'next/navigation';

const TEMPLATES = [
  '안녕하세요! 비슷한 레벨인 것 같아서 연락드려요. 함께 타면 좋을 것 같아요 😊',
  '안녕하세요! 원정 파트너를 찾고 있어요. 관심 있으시면 연락 주세요 🏔️',
];

export default function RequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const partner = PARTNERS.find((p) => p.id === id);
  if (!partner) notFound();

  const { matches, sendRequest } = useBelayStore();
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const pendingSent = matches.filter((m) => m.senderId === 'me' && m.status === 'pending').length;
  const slotsFull = pendingSent >= 3;

  const handleSend = () => {
    if (!msg.trim() || slotsFull) return;
    sendRequest(id, msg.trim());
    setSent(true);
    setTimeout(() => router.push('/match'), 1500);
  };

  return (
    <div className="mobile-shell flex flex-col min-h-dvh">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg)] flex items-center justify-between px-5 pt-4 pb-3 border-b border-[var(--border)]">
        <button onClick={() => router.back()} className="w-9 h-9 rounded-full bg-[#F0EDE6] flex items-center justify-center text-base">←</button>
        <span className="font-syne text-[15px] font-bold text-[var(--dark)]">매칭 요청</span>
        <div className="w-9" />
      </header>

      <div className="flex-1 px-5 py-5 space-y-5">
        {/* Recipient */}
        <div className="bg-white rounded-2xl border border-[var(--border)] p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-2xl shrink-0">
            {partner.emoji}
          </div>
          <div>
            <p className="font-syne text-[15px] font-bold text-[var(--dark)]">{partner.name}</p>
            <p className="text-[12.5px] text-[var(--muted)]">{partner.level} · ★ {
              partner.reviews.length
                ? (partner.reviews.reduce((a, r) => a + (r.belay + r.punctuality + r.communication + r.safety + r.wouldMatch) / 5, 0) / partner.reviews.length).toFixed(1)
                : '–'
            }</p>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-[13px] font-semibold text-[#374151] mb-2">메시지</label>
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            maxLength={200}
            rows={5}
            placeholder="간단한 자기소개와 함께 요청해 보세요"
            className="w-full border-[1.5px] border-[var(--border)] focus:border-[var(--accent)] rounded-xl p-3 text-[13.5px] leading-relaxed text-[var(--dark)] resize-none outline-none bg-white transition-colors"
          />
          <p className="text-right text-[11px] text-[var(--light)] mt-1">{msg.length} / 200</p>
        </div>

        {/* Templates */}
        <div>
          <p className="text-[12px] text-[var(--light)] mb-2">💡 빠른 템플릿</p>
          <div className="space-y-2">
            {TEMPLATES.map((t, i) => (
              <button key={i} onClick={() => setMsg(t)}
                className="w-full flex items-center justify-between bg-white border-[1.5px] border-[var(--border)] hover:border-[var(--accent)] hover:bg-[#FFF6F4] rounded-xl px-4 py-3 text-left transition-all">
                <span className="text-[13px] text-[#374151] truncate pr-2">"{t.slice(0, 24)}..."</span>
                <span className="text-[var(--light)] shrink-0">›</span>
              </button>
            ))}
          </div>
        </div>

        {/* Slots info */}
        <div className="bg-[#FFFBF0] border border-[#FDE68A] rounded-xl p-3">
          <p className="text-[12px] text-[#92400E] mb-2">⚠ 요청은 48시간 유효 · 미응답 시 자동 만료</p>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`w-2.5 h-2.5 rounded-full ${i < pendingSent ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}`} />
            ))}
            <span className="text-[12px] text-[#92400E] font-medium ml-1">동시 요청 {pendingSent} / 3건</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-8 pt-3">
        {sent ? (
          <div className="w-full h-[52px] bg-[var(--trust)] text-white rounded-[14px] font-syne text-[16px] font-bold flex items-center justify-center gap-2">
            ✓ 요청을 보냈어요!
          </div>
        ) : (
          <button onClick={handleSend} disabled={!msg.trim() || slotsFull}
            className="w-full h-[52px] bg-[var(--accent)] disabled:bg-[var(--border)] disabled:text-[var(--light)] text-white rounded-[14px] font-syne text-[16px] font-bold transition-colors cursor-pointer disabled:cursor-not-allowed">
            {slotsFull ? '슬롯이 가득 찼어요 (3/3)' : '요청 보내기'}
          </button>
        )}
      </div>
    </div>
  );
}
