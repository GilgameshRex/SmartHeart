import { Check, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MEMBERSHIP_RULES } from '../data/smartHeartData';
import { calculateSetupFee, PlannerSubscriptionChoice } from './SmartPlannerSection';

interface PricingCalculatorSectionProps {
  seniorMode: boolean;
  syncedPricing: {
    deviceCount: number;
    hardwareSubtotal: number;
    subChoice: PlannerSubscriptionChoice;
    version: number;
  };
}

type PlanView = 'basic' | 'premier_monthly' | 'premier_annual';

export default function PricingCalculatorSection({
  seniorMode,
  syncedPricing,
}: PricingCalculatorSectionProps) {
  const [needOnSiteSurvey, setNeedOnSiteSurvey] = useState(true);
  const [qualifiesOffset, setQualifiesOffset] = useState(true);
  const [deviceCount, setDeviceCount] = useState(7);
  const [selectedPlan, setSelectedPlan] = useState<PlanView>('basic');
  const [monthlySpend, setMonthlySpend] = useState(3500);

  useEffect(() => {
    if (syncedPricing.version > 0) {
      setDeviceCount(Math.max(1, syncedPricing.deviceCount));
      setQualifiesOffset(syncedPricing.hardwareSubtotal + calculateSetupFee(syncedPricing.deviceCount) >= 2500);
      if (syncedPricing.subChoice === 'premier_monthly') {
        setSelectedPlan('premier_monthly');
      } else if (syncedPricing.subChoice === 'premier_annual') {
        setSelectedPlan('premier_annual');
      } else {
        setSelectedPlan('basic');
      }
    }
  }, [syncedPricing]);

  const surveyFee = !needOnSiteSurvey ? 0 : qualifiesOffset ? 0 : 800;
  const setupFee = calculateSetupFee(deviceCount);
  const extraDevices = Math.max(0, deviceCount - 5);
  const isCapped = deviceCount >= 17;

  // Points calculation: every $100 earns 1 point (1 pt = $1 offset on $99 monthly fee)
  const earnedPoints = Math.floor(monthlySpend / 100);
  const basicMonthlyBase = 99;
  const pointsOffset = Math.min(basicMonthlyBase, earnedPoints);
  const basicNetMonthly = basicMonthlyBase - pointsOffset;

  const premierMonthly = 399;
  const premierAnnual = 3990;
  const premierAnnualSavings = premierMonthly * 12 - premierAnnual; // $798

  const oneTimeServiceTotal = surveyFee + setupFee;

  return (
    <section id="pricing" className="py-16 lg:py-20 bg-[#111E1A] text-slate-100 border-b border-emerald-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-emerald-300 mb-2">
              多階服務計費與「揪感心 Home++」試算器
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              三階段透明收費架構，算得清楚才放心
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            自由調整裝置台數與每月日常消費額，立即試算到府場勘折抵、全屋連網費與 Home++ 點數折抵。
          </p>
        </div>

        {/* Stage 1 & Stage 2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          {/* Stage 1: Consultation & Survey */}
          <div className="lg:col-span-5 rounded-xl border border-emerald-900/60 bg-[#182924] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-300 mb-1">階段一 · 諮詢與診斷費</p>
              <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                線上/門市免費問診 · 到府場勘評估
              </h3>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2.5 border-b border-emerald-900/60">
                  <span className="text-slate-200 font-medium">線上 3 分鐘問診 / 門市體驗</span>
                  <span className="font-bold text-emerald-300 tabular-nums">免費 NT$ 0</span>
                </div>

                <label className="flex items-start justify-between gap-3 py-2 cursor-pointer">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={needOnSiteSurvey}
                      onChange={(e) => setNeedOnSiteSurvey(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#2DD4BF]"
                    />
                    <div>
                      <span className="font-semibold text-white">到府場勘與全屋評估</span>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Wi-Fi 涵蓋量測、插座動線與舊家電相容性診斷
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-white tabular-nums shrink-0">NT$ 800</span>
                </label>

                <label className="flex items-start justify-between gap-3 py-2 cursor-pointer">
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={qualifiesOffset}
                      disabled={!needOnSiteSurvey}
                      onChange={(e) => setQualifiesOffset(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#2DD4BF] disabled:opacity-40"
                    />
                    <div>
                      <span className={`font-semibold ${needOnSiteSurvey ? 'text-white' : 'text-slate-500'}`}>
                        後續購買方案或設定包滿 $2,500
                      </span>
                      <p className="text-xs text-slate-400 mt-0.5">符合門檻可全額折抵到府診斷費 $800</p>
                    </div>
                  </div>
                  <span
                    className={`font-semibold tabular-nums shrink-0 ${
                      needOnSiteSurvey && qualifiesOffset ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  >
                    {needOnSiteSurvey && qualifiesOffset ? '- NT$ 800' : 'NT$ 0'}
                  </span>
                </label>
              </div>

              <div className="mt-4 p-4 rounded-lg bg-[#12201C] border border-emerald-900/70 text-xs text-slate-300 leading-relaxed">
                <p className="font-semibold text-emerald-200 mb-1">
                  政府節能補助與長照資源引導說明
                </p>
                顧問可協助長輩與家屬理解住宅家電汰舊換新補助、節能電器貨物稅減徵退稅，並評估轉介政府特約輔具及緊急救援單位。相關補助依主管機關規定及個別資格辦理，不視為直接折扣或保證取得的收益。
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-emerald-900/60 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">階段一小計</span>
              <span className="text-xl font-bold text-white tabular-nums">
                NT$ {surveyFee.toLocaleString('zh-TW')}
              </span>
            </div>
          </div>

          {/* Stage 2: Whole-Home Setup Package Calculator */}
          <div className="lg:col-span-7 rounded-xl border border-emerald-900/60 bg-[#182924] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-300 mb-1">階段二 · 一站式連網設定（一次性加值）</p>
                  <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                    智慧全屋連網設定包試算
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-300 tabular-nums">
                  基礎 $1,200（含 5 台）· 第 6 台起 +$200/台 · 上限 $3,600
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                包含跨品牌 Matter Ecosystem 設定、離家與睡眠自動化腳本建置、語音助理對接與大字體指令卡製作。
              </p>

              {/* Device Count Control */}
              <div className="mt-6 p-5 rounded-xl bg-[#12201C] border border-emerald-900/70">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <label htmlFor="device-count-range" className="text-sm font-semibold text-white">
                      預計連網設定的智慧裝置總數
                    </label>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {deviceCount <= 5
                        ? '目前在 5 台基礎包涵蓋範圍內'
                        : isCapped
                        ? `超出基礎 5 台共 ${extraDevices} 台（已達最高上限 $3,600，超划算！）`
                        : `基礎 5 台 + 額外 ${extraDevices} 台 × $200`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="減少連網裝置數"
                      onClick={() => setDeviceCount((c) => Math.max(1, c - 1))}
                      disabled={deviceCount <= 1}
                      className="btn-float w-10 h-10 inline-flex items-center justify-center rounded-lg border border-emerald-800 bg-[#182924] text-white hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-16 text-center text-xl font-bold font-mono-num text-white">
                      {deviceCount} 台
                    </span>
                    <button
                      type="button"
                      aria-label="增加連網裝置數"
                      onClick={() => setDeviceCount((c) => Math.min(24, c + 1))}
                      disabled={deviceCount >= 24}
                      className="btn-float w-10 h-10 inline-flex items-center justify-center rounded-lg border border-emerald-800 bg-[#182924] text-white hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <input
                  id="device-count-range"
                  type="range"
                  min={1}
                  max={24}
                  value={deviceCount}
                  onChange={(e) => setDeviceCount(Number(e.target.value))}
                  className="w-full smart-slider"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2 tabular-nums">
                  <span>1 台</span>
                  <span>5 台（基礎包）</span>
                  <span>11 台</span>
                  <span>17 台（$3,600 封頂）</span>
                  <span>24 台</span>
                </div>
              </div>

              {/* Calculation Formula Breakdown */}
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">基礎設定費（含 5 台）</p>
                  <p className="mt-1 text-base font-bold text-white tabular-nums">NT$ 1,200</p>
                </div>
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">加購台數費（{extraDevices} 台）</p>
                  <p className="mt-1 text-base font-bold text-white tabular-nums">
                    NT$ {(extraDevices * 200).toLocaleString('zh-TW')}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">上限封頂保護</p>
                  <p className="mt-1 text-base font-bold text-emerald-300 tabular-nums">
                    {isCapped ? '已觸發省下 $' + ((1200 + extraDevices * 200) - 3600).toLocaleString('zh-TW') : '上限 $3,600'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-emerald-900/60 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-sm font-medium text-slate-300">階段一 + 階段二 服務費合計</span>
                <p className="text-xs text-slate-400 tabular-nums">
                  場勘 NT$ {surveyFee.toLocaleString('zh-TW')} + 全屋連網設定 NT$ {setupFee.toLocaleString('zh-TW')}
                </p>
              </div>
              <span className="text-2xl font-bold text-white tabular-nums">
                NT$ {oneTimeServiceTotal.toLocaleString('zh-TW')}
              </span>
            </div>
          </div>
        </div>

        {/* Stage 3: Home++ Subscription Plans & Points Simulator */}
        <div className="rounded-xl border border-emerald-900/60 bg-[#182924] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-emerald-900/60">
            <div>
              <p className="text-xs font-semibold text-emerald-300 mb-1">階段三 · 「揪感心 Home++」智慧維護訂閱制</p>
              <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}>
                長期連線守護與會員點數折抵試算
              </h3>
            </div>

            {/* Plan Selector */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#12201C] border border-emerald-900/70 rounded-lg">
              {(
                [
                  { id: 'basic', label: '基礎會員 $99/月' },
                  { id: 'premier_monthly', label: '尊榮月繳 $399/月' },
                  { id: 'premier_annual', label: '尊榮年繳 $3,990/年' },
                ] as { id: PlanView; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPlan(tab.id)}
                  className={`btn-float px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedPlan === tab.id
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Side-by-Side Plan Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-stretch">
            {/* Basic Membership Card */}
            <div
              className={`lg:col-span-5 rounded-xl border p-6 flex flex-col justify-between bg-[#12201C] ${
                selectedPlan === 'basic' ? 'border-[#2DD4BF] ring-1 ring-[#2DD4BF]/60' : 'border-emerald-900/70'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-lg font-bold text-white">基礎會員方案</h4>
                  <span className="text-2xl font-bold text-emerald-300 tabular-nums">
                    $99<span className="text-sm font-normal text-slate-400"> / 月</span>
                  </span>
                </div>
                <p className="text-sm text-slate-300 mt-1">適合想穩定維持全屋連線與日常耗材提醒的家庭</p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0" />
                    <span>遠端技術支援：智慧家電斷線排除、操作指導與故障諮詢</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0" />
                    <span>耗材更換提醒：主動通知空氣清淨機濾網、淨水器濾芯更換時間</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#5EEAD4] mt-0.5 shrink-0" />
                    <span>消費集點折抵：每消費滿 $100 累積 1 點，1 點可折抵 $1 訂閱月費</span>
                  </li>
                </ul>
              </div>

              {/* Points Offset Simulator */}
              <div className="mt-6 pt-5 border-t border-emerald-900/60">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label htmlFor="monthly-spend-slider" className="text-xs font-semibold text-slate-200">
                    試算每月家電／耗材消費集點折抵
                  </label>
                  <span className="text-sm font-bold text-[#5EEAD4] tabular-nums">
                    NT$ {monthlySpend.toLocaleString('zh-TW')} / 月
                  </span>
                </div>
                <input
                  id="monthly-spend-slider"
                  type="range"
                  min={0}
                  max={15000}
                  step={500}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  className="w-full smart-slider"
                />
                <div className="mt-3 p-3.5 rounded-lg bg-[#182924] border border-emerald-900/70 flex items-center justify-between text-sm">
                  <div>
                    <p className="text-slate-300 tabular-nums">
                      可獲 <strong className="text-white">{earnedPoints} 點</strong>（折抵 ${pointsOffset}）
                    </p>
                    <p className="text-xs text-slate-400">不足 $99 部分再自行支付</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">折抵後實付</p>
                    <p className="text-xl font-bold text-[#5EEAD4] tabular-nums">
                      NT$ {basicNetMonthly}
                      <span className="text-xs font-normal text-slate-400"> / 月</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premier Membership Card */}
            <div
              className={`lg:col-span-7 rounded-xl border p-6 flex flex-col justify-between bg-[#12201C] ${
                selectedPlan !== 'basic' ? 'border-[#2DD4BF] ring-1 ring-[#2DD4BF]/60' : 'border-emerald-900/70'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-white">尊榮會員方案（含基礎會員全部權益）</h4>
                    <p className="text-sm text-slate-300 mt-1">
                      結合到府健檢、年度回購抵用與環保舊機回收的完整家庭方案
                    </p>
                  </div>
                  <div className="text-right">
                    {selectedPlan === 'premier_annual' ? (
                      <div>
                        <span className="text-2xl font-bold text-emerald-300 tabular-nums">$3,990</span>
                        <span className="text-sm text-slate-400"> / 年</span>
                        <p className="text-xs font-semibold text-emerald-300 tabular-nums">
                          較月繳省下 NT$ {premierAnnualSavings}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <span className="text-2xl font-bold text-emerald-300 tabular-nums">$399</span>
                        <span className="text-sm text-slate-400"> / 月</span>
                        <p className="text-xs text-slate-400">需連續訂閱 12 個月</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  <div className="p-4 rounded-lg bg-[#182924] border border-emerald-900/60">
                    <p className="text-sm font-bold text-white">1. 年度到府家電健檢</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      每年一次專人到府檢測全屋 Wi-Fi 連線、設備基本檢查與長輩操作指導（須提前預約）。
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#182924] border border-emerald-900/60">
                    <p className="text-sm font-bold text-white tabular-nums">2. 年度回購抵用券 $1,000</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      完成年度訂閱週期即贈 2 張面額 $500 家電回購抵用券，可於符合門檻之消費折抵。
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#182924] border border-emerald-900/60">
                    <p className="text-sm font-bold text-white">3. 免費到府舊家電回收</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      每年度享 1 次免費預約到府搬運回收（不強制買新機，每次最多 2 台指定家電，限標準搬運範圍）。
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#182924] border border-emerald-900/60">
                    <p className="text-sm font-bold text-white">4. 優先預約技術顧問</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                      享有優先預約門市體驗、到府場勘檔期與會員專屬維修／耗材優惠。
                    </p>
                  </div>
                </div>
              </div>

              {/* Net Effective Value Summary */}
              <div className="mt-6 pt-5 border-t border-emerald-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm text-slate-300">
                  年度價值試算：含 $1,000 回購券 + 到府健檢 + 免費舊機回收
                  {selectedPlan === 'premier_monthly' && '（亦可享點數折抵）'}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs text-slate-400">扣除 $1,000 回購券等效年費約</span>
                  <p className="text-xl font-bold text-white tabular-nums">
                    NT$ {(selectedPlan === 'premier_annual' ? 2990 : 399 * 12 - 1000).toLocaleString('zh-TW')}
                    <span className="text-xs font-normal text-slate-400"> / 年</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Governance & Compliance Rules */}
          <div className="mt-8 pt-6 border-t border-emerald-900/60">
            <h4 className="text-sm font-bold text-emerald-200 mb-3">
              會員制度與多階服務關鍵執行規範提醒
            </h4>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-slate-300 list-decimal pl-5">
              {MEMBERSHIP_RULES.map((rule) => (
                <li key={rule} className="leading-relaxed">
                  {rule}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
