import { useLanguage } from '../contexts/LanguageContext';
import { getPageItems, PageId } from '../data/smartHeartData';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function Footer({ activePage, onNavigate }: FooterProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const pageItems = getPageItems(lang);

  return (
    <footer className="bg-[#080F15] text-slate-300 pt-12 pb-24 sm:pb-20 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-lg font-bold text-white tracking-tight">
            {isEn
              ? 'ELife · SmartPlanner Smart Living Advisory Platform'
              : '全國電子 · SmartPlanner 智慧生活顧問平台'}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            {isEn
              ? 'Transforming retail into caring advisory: integrating the 5-step OMO journey, 3-tier smart triage, Home++ smart lighting, and store AV rentals.'
              : '由商品銷售導向轉型為顧問服務導向：整合 OMO 五步顧問旅程、三級智慧分流體驗、Home++ 全屋智慧照明整合與門市電器租賃服務。'}
          </p>
        </div>

        <nav
          aria-label={isEn ? 'Footer Navigation' : '頁尾頁面導覽'}
          className="flex flex-wrap items-center gap-5 text-sm text-slate-300"
        >
          {pageItems.map((item) => {
            const isActive = item.id === activePage;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-[#5EEAD4] font-semibold underline underline-offset-4'
                    : 'hover:text-[#5EEAD4]'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
        <p>
          {isEn
            ? 'Proposal by Dreamer Advisory | Brand: ELife | All amounts priced in NT$.'
            : '提案團隊：尋夢家顧問企業社｜委託品牌：全國電子｜所有金額均以新台幣（NT$）計價。'}
        </p>
        <p>
          {isEn
            ? 'Subsidy eligibility, pilot budget, and KPIs are subject to official rules and live validation.'
            : '相關補助資格、試營運預算與 KPI 指標均依實際主管機關規定及營運驗證為準。'}
        </p>
      </div>
    </footer>
  );
}
