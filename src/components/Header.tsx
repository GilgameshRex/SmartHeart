import { Check, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PAGE_ITEMS, PageId } from '../data/smartHeartData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  const currentPageItem = PAGE_ITEMS.find((p) => p.id === activePage) ?? PAGE_ITEMS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectPage = (pageId: PageId) => {
    setMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#081018] text-white border-b border-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          className="text-xl font-bold tracking-tight text-white hover:text-[#5EEAD4] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5EEAD4] rounded"
        >
          SmartPlanner
        </button>

        {/* Zone 2 & 3: Unified Navigation Menu + Primary Action */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0" ref={menuContainerRef}>
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="btn-float inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-slate-100 bg-[#111E2A] hover:bg-[#172838] border border-slate-700 hover:border-[#2DD4BF]/60 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5EEAD4]"
            >
              {menuOpen ? (
                <X className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              ) : (
                <Menu className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              )}
              <span>瀏覽選單</span>
              <span aria-hidden="true" className="text-slate-500 hidden sm:inline">
                ·
              </span>
              <span className="text-[#5EEAD4] hidden sm:inline">{currentPageItem.shortLabel}</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="網站頁面導覽選單"
                className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-[#0D1822] border border-slate-700 shadow-2xl p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-slate-800 mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">選擇要前往的頁面</span>
                  <span className="text-xs text-[#5EEAD4] font-medium">共 5 個專頁</span>
                </div>

                <div className="space-y-1">
                  {PAGE_ITEMS.map((item, idx) => {
                    const isActive = item.id === activePage;
                    return (
                      <button
                        key={item.id}
                        role="menuitem"
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handleSelectPage(item.id)}
                        className={`btn-float w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                          isActive
                            ? 'bg-[#0F766E]/25 border-[#2DD4BF]/60 text-white'
                            : 'bg-transparent border-transparent text-slate-200 hover:bg-[#152432] hover:border-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono-num text-[#5EEAD4] font-semibold">
                              0{idx + 1}
                            </span>
                            <span className="text-sm font-semibold">{item.label}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                            {item.description}
                          </p>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-[#5EEAD4] mt-1 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-2 pt-2 border-t border-slate-800 sm:hidden">
                  <button
                    type="button"
                    onClick={() => handleSelectPage('quiz')}
                    className="btn-float w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
                  >
                    預約門市顧問
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSelectPage('quiz')}
            className="btn-float hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EEAD4]"
          >
            預約門市顧問
          </button>
        </div>
      </div>
    </header>
  );
}
