'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/',        icon: '🏠', label: '홈' },
  { href: '/match',  icon: '🔗', label: '매칭' },
  { href: '/reviews',icon: '⭐', label: '후기' },
  { href: '/profile',icon: '👤', label: '나' },
];

export default function TabBar() {
  const path = usePathname();
  const active = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href);

  return (
    <nav className="sticky bottom-0 bg-white border-t border-[var(--border)] flex justify-around py-2 pb-5 z-50">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href}
          className="flex flex-col items-center gap-0.5 px-4 py-1">
          <span className="text-xl leading-none">{t.icon}</span>
          <span className={`text-[10px] font-medium ${
            active(t.href) ? 'text-[var(--accent)]' : 'text-[var(--light)]'
          }`}>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
