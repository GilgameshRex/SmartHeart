export default function Footer() {
  return (
    <footer className="bg-[#080F15] text-slate-300 py-12 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-lg font-bold text-white tracking-tight">全國電子 · SmartHeart 智慧生活顧問平台</p>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            由商品銷售導向轉型為顧問服務導向：整合 OMO 五步顧問旅程、SmartPlanner 三級智慧分流、Home++ 全屋智慧照明整合與門市電器租賃服務。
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
            照明與租賃試算
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
        <p>提案團隊：尋夢家顧問企業社｜委託品牌：全國電子｜所有金額均以新台幣（NT$）計價。</p>
        <p>相關補助資格、試營運預算與 KPI 指標均依實際主管機關規定及營運驗證為準。</p>
      </div>
    </footer>
  );
}
