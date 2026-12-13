export default function Footer() {
  return (
    <footer className="bg-[#080F15] text-slate-300 py-12 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-lg font-bold text-white tracking-tight">SmartHeart 智慧生活顧問平台</p>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            透過 OMO 五步顧問旅程、SmartPlanner 門市導引與 Home++ 智慧維護訂閱，協助每個家庭降低智慧家電使用門檻，實現安心、省電與便利的居家日常。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
          <a href="#journey" className="hover:text-[#5EEAD4] transition-colors whitespace-nowrap">
            五步旅程
          </a>
          <a href="#quiz" className="hover:text-[#5EEAD4] transition-colors whitespace-nowrap">
            生活情境測驗
          </a>
          <a href="#planner" className="hover:text-[#5EEAD4] transition-colors whitespace-nowrap">
            SmartPlanner
          </a>
          <a href="#pricing" className="hover:text-[#5EEAD4] transition-colors whitespace-nowrap">
            Home++ 試算
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
        <p>本網站為 SmartHeart 智慧生活顧問平台互動概念原型，所有金額均以新台幣（NT$）計價。</p>
        <p>服務與補助資格依實際公告與主管機關規定辦理。</p>
      </div>
    </footer>
  );
}
