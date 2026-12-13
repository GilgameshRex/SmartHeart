import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onJumpToBooking: () => void;
}

const NAV_ITEMS = [
  { href: '#journey', label: '五步旅程' },
  { href: '#quiz', label: '生活測驗' },
  { href: '#planner', label: 'SmartPlanner' },
  { href: '#pricing', label: '計費與訂閱' },
];

export default function Header({ onJumpToBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#081018] text-white border-b border-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5EEAD4] rounded"
        >
          SmartHeart
        </a>

        <nav aria-label="主要導覽" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#5EEAD4] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#5EEAD4]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="btn-float hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EEAD4]"
          >
            預約門市顧問
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={mobileOpen}
            className="btn-float md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#081018] px-4 py-4 space-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-base font-medium text-slate-100 hover:bg-slate-800 rounded-lg"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJumpToBooking();
            }}
            className="btn-float w-full mt-2 px-4 py-3 text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
          >
            預約門市顧問
          </button>
        </div>
      )}
    </header>
  );
}
