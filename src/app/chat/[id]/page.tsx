'use client';
import { use, useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBelayStore } from '@/lib/store';
import { PARTNERS, ME } from '@/lib/data';

const GYM_SUGGESTIONS = ['클라이밍파크 홍대', '더클라임 강남', '클라이밍파크 신촌', '더클라임 일산'];

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: matchId } = use(params);
  const { matches, chats, sendChat, completeMatch } = useBelayStore();
  const router = useRouter();

  const match = matches.find((m) => m.id === matchId);
  if (!match) return <NotFound />;

  const partnerId = match.senderId === 'me' ? match.receiverId : match.senderId;
  const partner = partnerId === 'me' ? ME : PARTNERS.find((p) => p.id === partnerId);

  const messages = chats.filter((c) => c.matchId === matchId);
  const [input, setInput] = useState('');
  const [showComplete, setShowComplete] = useState(false);
  const [gym, setGym] = useState('');
  const [date, setDate] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendChat(matchId, input.trim());
    setInput('');
  };

  const handleComplete = () => {
    if (!gym || !date) return;
    completeMatch(matchId, gym, date);
    setShowComplete(false);
    router.push('/reviews');
  };

  return (
    <div className="mobile-shell flex flex-col min-h-dvh">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-[var(--border)] flex items-center gap-3 px-4 py-3">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-full bg-[#F0EDE6] flex items-center justify-center text-sm">←</button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-xl">
          {partner?.emoji}
        </div>
        <div className="flex-1">
          <p className="font-syne text-[14px] font-bold text-[var(--dark)]">{partner?.name}</p>
          <p className="text-[11px] text-[var(--muted)]">{partner?.level} · {partner?.gym}</p>
        </div>
        <button onClick={() => setShowComplete(true)}
          className="text-[12px] font-semibold text-[var(--accent)] px-3 py-1.5 rounded-xl border border-[var(--accent)] hover:bg-[#FFF4F2] transition-colors">
          등반 완료
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-24">
        {/* System message */}
        <div className="text-center">
          <span className="text-[11.5px] text-[var(--light)] bg-[#F5F2EC] px-3 py-1 rounded-full">
            매칭됐어요! 암장과 날짜를 정해보세요 🧗
          </span>
        </div>

        {messages.length === 0 && (
          <div className="flex flex-col items-center py-8 gap-2">
            <span className="text-4xl">💬</span>
            <p className="text-[13px] text-[var(--muted)]">첫 메시지를 보내보세요</p>
          </div>
        )}

        {messages.map((msg) => {
          const isMe = msg.senderId === 'me';
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed ${
                isMe
                  ? 'bg-[var(--accent)] text-white rounded-br-sm'
                  : 'bg-white border border-[var(--border)] text-[var(--dark)] rounded-bl-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          );
        })}

        {/* Gym suggestions */}
        {messages.length === 0 && (
          <div className="mt-4">
            <p className="text-[11px] text-[var(--light)] mb-2">암장 추천</p>
            <div className="flex gap-2 flex-wrap">
              {GYM_SUGGESTIONS.map((g) => (
                <button key={g} onClick={() => sendChat(matchId, `${g} 어때요?`)}
                  className="px-3 py-1.5 bg-white border border-[var(--border)] rounded-full text-[12px] text-[#374151] hover:border-[var(--accent)] transition-colors">
                  📍 {g}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="fixed bottom-0 inset-x-0 max-w-[390px] mx-auto bg-white border-t border-[var(--border)] px-4 py-3 flex gap-2 items-end">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
          placeholder="메시지 입력..."
          rows={1}
          className="flex-1 border border-[var(--border)] rounded-2xl px-4 py-2.5 text-[13.5px] outline-none resize-none focus:border-[var(--accent)] transition-colors"
        />
        <button onClick={handleSend} disabled={!input.trim()}
          className="w-10 h-10 rounded-full bg-[var(--accent)] disabled:bg-[var(--border)] text-white flex items-center justify-center text-lg transition-colors shrink-0">
          ↑
        </button>
      </div>

      {/* Complete modal */}
      {showComplete && (
        <div className="fixed inset-0 bg-black/40 flex items-end z-50" onClick={() => setShowComplete(false)}>
          <div className="w-full max-w-[390px] mx-auto bg-white rounded-t-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-syne text-[18px] font-bold text-[var(--dark)] mb-4">등반 완료 기록</h3>
            <label className="block text-[13px] font-semibold text-[#374151] mb-1">암장</label>
            <select value={gym} onChange={(e) => setGym(e.target.value)}
              className="w-full border border-[var(--border)] rounded-xl px-3 py-2.5 text-[13.5px] mb-3 outline-none focus:border-[var(--accent)]">
              <option value="">선택하세요</option>
              {GYM_SUGGESTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <label className="block text-[13px] font-semibold text-[#374151] mb-1">날짜</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
              className="w-full border border-[var(--border)] rounded-xl px-3 py-2.5 text-[13.5px] mb-5 outline-none focus:border-[var(--accent)]" />
            <button onClick={handleComplete} disabled={!gym || !date}
              className="w-full h-12 bg-[var(--accent)] disabled:bg-[var(--border)] disabled:text-[var(--light)] text-white rounded-2xl font-syne font-bold text-[15px] transition-colors">
              완료 처리 → 후기 작성
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NotFound() {
  const router = useRouter();
  return (
    <div className="mobile-shell flex flex-col items-center justify-center min-h-dvh gap-4">
      <span className="text-5xl">🔍</span>
      <p className="text-[var(--muted)]">채팅방을 찾을 수 없어요</p>
      <button onClick={() => router.back()} className="text-[var(--accent)] font-semibold">← 돌아가기</button>
    </div>
  );
}
