'use client';
import Link from 'next/link';
import { useBelayStore } from '@/lib/store';
import { PARTNERS, ME } from '@/lib/data';
import TabBar from '@/components/TabBar';

const STATUS_LABEL: Record<string, string> = {
  pending: '대기 중',
  accepted: '수락됨',
  rejected: '거절됨',
  completed: '완료',
};
const STATUS_COLOR: Record<string, string> = {
  pending: 'text-orange-500 bg-orange-50',
  accepted: 'text-[var(--trust)] bg-[var(--trust-bg)]',
  rejected: 'text-red-400 bg-red-50',
  completed: 'text-[var(--light)] bg-gray-100',
};

export default function MatchPage() {
  const { matches, acceptMatch, rejectMatch } = useBelayStore();

  const received = matches.filter((m) => m.receiverId === 'me');
  const sent = matches.filter((m) => m.senderId === 'me');

  const getPartner = (id: string) =>
    id === 'me' ? ME : PARTNERS.find((p) => p.id === id);

  return (
    <div className="mobile-shell flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[var(--bg)] px-5 pt-4 pb-3 border-b border-[var(--border)]">
        <h1 className="font-syne text-[22px] font-extrabold text-[var(--dark)]">매칭</h1>
      </header>

      <main className="flex-1 py-4 space-y-6 pb-24">
        {/* Received */}
        <section className="px-5">
          <h2 className="font-syne text-[14px] font-bold text-[var(--dark)] mb-3">받은 요청 ({received.length})</h2>
          {received.length === 0 ? (
            <EmptyState msg="받은 요청이 없어요" />
          ) : (
            <div className="space-y-3">
              {received.map((m) => {
                const sender = getPartner(m.senderId);
                return (
                  <div key={m.id} className="bg-white rounded-2xl border border-[var(--border)] p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-xl shrink-0">
                        {sender?.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-syne text-[14px] font-bold text-[var(--dark)]">{sender?.name}</p>
                        <p className="text-[12px] text-[var(--muted)]">{sender?.level} · {sender?.gym}</p>
                      </div>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUS_COLOR[m.status]}`}>
                        {STATUS_LABEL[m.status]}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#374151] bg-[var(--bg)] rounded-xl p-3 mb-3 leading-relaxed">"{m.message}"</p>
                    {m.status === 'pending' && (
                      <div className="flex gap-2">
                        <button onClick={() => rejectMatch(m.id)}
                          className="flex-1 h-10 rounded-xl border border-[var(--border)] text-[13px] font-semibold text-[var(--muted)] hover:bg-gray-50 transition-colors">
                          거절
                        </button>
                        <button onClick={() => acceptMatch(m.id)}
                          className="flex-1 h-10 rounded-xl bg-[var(--accent)] text-white text-[13px] font-semibold hover:bg-[var(--accent-dark)] transition-colors">
                          수락
                        </button>
                      </div>
                    )}
                    {m.status === 'accepted' && (
                      <Link href={`/chat/${m.id}`}
                        className="flex items-center justify-center h-10 rounded-xl bg-[var(--dark)] text-white text-[13px] font-semibold hover:opacity-90 transition-opacity">
                        채팅 시작하기 →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Sent */}
        <section className="px-5">
          <h2 className="font-syne text-[14px] font-bold text-[var(--dark)] mb-3">보낸 요청 ({sent.length})</h2>
          {sent.length === 0 ? (
            <EmptyState msg="아직 보낸 요청이 없어요" />
          ) : (
            <div className="space-y-3">
              {sent.map((m) => {
                const receiver = getPartner(m.receiverId);
                return (
                  <div key={m.id} className="bg-white rounded-2xl border border-[var(--border)] p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E8E4DC] to-[#D0CAC0] flex items-center justify-center text-xl shrink-0">
                        {receiver?.emoji}
                      </div>
                      <div className="flex-1">
                        <p className="font-syne text-[14px] font-bold text-[var(--dark)]">{receiver?.name}</p>
                        <p className="text-[12px] text-[var(--muted)]">{receiver?.level} · {receiver?.gym}</p>
                      </div>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUS_COLOR[m.status]}`}>
                        {STATUS_LABEL[m.status]}
                      </span>
                    </div>
                    {m.status === 'accepted' && (
                      <Link href={`/chat/${m.id}`}
                        className="mt-2 flex items-center justify-center h-10 rounded-xl bg-[var(--dark)] text-white text-[13px] font-semibold hover:opacity-90 transition-opacity">
                        채팅 시작하기 →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <TabBar />
    </div>
  );
}

function EmptyState({ msg }: { msg: string }) {
  return (
    <div className="flex flex-col items-center py-8 gap-2">
      <span className="text-4xl">🔗</span>
      <p className="text-[13px] text-[var(--muted)]">{msg}</p>
    </div>
  );
}
