import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageItems, PageId } from '../data/smartHeartData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const { lang, setLang } = useLanguage();
  const isEn = lang === 'en';

  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  const pageItems = getPageItems(lang);
  const currentPageItem = pageItems.find((p) => p.id === activePage) ?? pageItems[0];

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
              <span>{isEn ? 'Menu' : '選單'}</span>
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
                aria-label={isEn ? 'Site Navigation Menu' : '網站頁面導覽選單'}
                className="absolute right-0 mt-2 w-64 rounded-xl bg-[#0D1822] border border-slate-700 shadow-2xl p-2 z-50"
              >
                <div className="space-y-1">
                  {pageItems.map((item) => {
                    const isActive = item.id === activePage;
                    return (
                      <button
                        key={item.id}
                        role="menuitem"
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handleSelectPage(item.id)}
                        className={`btn-float w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-[#0F766E]/25 border-[#2DD4BF]/60 text-white'
                            : 'bg-transparent border-transparent text-slate-200 hover:bg-[#152432] hover:border-slate-700'
                        }`}
                      >
                        <span className="text-sm font-semibold whitespace-nowrap">{item.label}</span>
                        {isActive && <Check className="w-4 h-4 text-[#5EEAD4] shrink-0" />}
                      </button>
                    );
                  })}

                  {/* Language Switch Row Inside Menu */}
                  <div className="pt-2 mt-1 border-t border-slate-800 px-2 pb-1 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                      <Globe className="w-3.5 h-3.5 text-[#5EEAD4]" />
                      {isEn ? 'Language' : '語言'}
                    </span>
                    <div className="inline-flex p-0.5 rounded-md bg-[#111E2A] border border-slate-700">
                      <button
                        type="button"
                        onClick={() => setLang('zh')}
                        className={`px-2 py-1 text-xs font-semibold rounded cursor-pointer ${
                          lang === 'zh' ? 'bg-[#0F766E] text-white' : 'text-slate-300'
                        }`}
                      >
                        繁中
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-2 py-1 text-xs font-semibold rounded cursor-pointer ${
                          lang === 'en' ? 'bg-[#0F766E] text-white' : 'text-slate-300'
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-800 sm:hidden">
                  <button
                    type="button"
                    onClick={() => handleSelectPage('quiz')}
                    className="btn-float w-full px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
                  >
                    {isEn ? 'Book Advisor' : '預約門市顧問'}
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
            {isEn ? 'Book Advisor' : '預約門市顧問'}
          </button>
        </div>
      </div>
    </header>
  );
}
