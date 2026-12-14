import { ArrowLeft, ArrowRight, Check, Lightbulb, Minus, Plus, Speaker } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  getCommercialGovernanceNotes,
  getLightingCategories,
  getPocMetricsSummary,
  getRentalEquipmentItems,
  PageId,
} from '../data/smartHeartData';
import { calculateSetupFee, PlannerAddOnChoice } from './SmartPlannerSection';

interface PricingCalculatorSectionProps {
  seniorMode: boolean;
  syncedPricing: {
    deviceCount: number;
    hardwareSubtotal: number;
    addOnChoice: PlannerAddOnChoice;
    version: number;
  };
  onNavigate: (page: PageId) => void;
}

type Stage3Tab = 'lighting' | 'rental';
type RentalMode = 'single' | 'monthly' | 'corporate';

export default function PricingCalculatorSection({
  seniorMode,
  syncedPricing,
  onNavigate,
}: PricingCalculatorSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const lightingCategories = getLightingCategories(lang);
  const rentalItems = getRentalEquipmentItems(lang);
  const governanceNotes = getCommercialGovernanceNotes(lang);
  const pocSummary = getPocMetricsSummary(lang);

  const [needOnSiteSurvey, setNeedOnSiteSurvey] = useState(true);
  const [qualifiesOffset, setQualifiesOffset] = useState(true);
  const [deviceCount, setDeviceCount] = useState(7);

  const [stage3Tab, setStage3Tab] = useState<Stage3Tab>('lighting');
  const [selectedLightingId, setSelectedLightingId] = useState<string>(lightingCategories[0].id);

  const [selectedRentalId, setSelectedRentalId] = useState<string>(rentalItems[3].id);
  const [rentalMode, setRentalMode] = useState<RentalMode>('single');
  const [rentalUnits, setRentalUnits] = useState<number>(1);
  const [rentalDuration, setRentalDuration] = useState<number>(2);

  useEffect(() => {
    if (syncedPricing.version > 0) {
      const clampedDevices = Math.min(15, Math.max(1, syncedPricing.deviceCount));
      setDeviceCount(clampedDevices);
      setQualifiesOffset(
        syncedPricing.hardwareSubtotal + calculateSetupFee(clampedDevices) >= 2500
      );

      if (syncedPricing.addOnChoice === 'rental_audio') {
        setStage3Tab('rental');
      } else if (syncedPricing.addOnChoice === 'lighting_whole') {
        setStage3Tab('lighting');
        setSelectedLightingId('whole_home_lighting');
      } else if (syncedPricing.addOnChoice === 'lighting_elder') {
        setStage3Tab('lighting');
        setSelectedLightingId('elder_lighting');
      }
    }
  }, [syncedPricing]);

  const surveyFee = !needOnSiteSurvey ? 0 : qualifiesOffset ? 0 : 800;
  const setupFee = calculateSetupFee(deviceCount);
  const extraDevices = Math.max(0, Math.min(deviceCount, 15) - 5);
  const isAtMaxLimit = deviceCount >= 15;
  const oneTimeServiceTotal = surveyFee + setupFee;

  const activeLighting =
    lightingCategories.find((c) => c.id === selectedLightingId) || lightingCategories[0];
  const activeRentalItem =
    rentalItems.find((r) => r.id === selectedRentalId) || rentalItems[0];

  const rentalEstimatedFee =
    rentalMode === 'single'
      ? activeRentalItem.singleDayRate * rentalDuration * rentalUnits
      : rentalMode === 'monthly'
      ? activeRentalItem.monthlyRate * rentalDuration * rentalUnits
      : Math.round(activeRentalItem.monthlyRate * 12 * 0.85) * rentalUnits;

  const totalDeposit = activeRentalItem.deposit * rentalUnits;

  return (
    <section
      id="pricing"
      className="py-16 lg:py-20 bg-[#111E1A] text-slate-100 border-b border-emerald-900/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-emerald-300 mb-2">
              {isEn
                ? 'Value-Added Services & Diversified Business Model Calculator'
                : '共通專業加值服務與多元收益商業模式試算'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isEn
                ? 'Survey Waiver, $3,200 Setup Cap, Smart Lighting & Rentals'
                : '到府場勘折抵、連網上限 $3,200、智慧照明與電器租賃'}
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            {isEn
              ? 'Simulate Stage 1 survey fee waiver, Stage 2 appliance pairing (capped at 15 devices / $3,200), Home++ lighting integration, and store AV rentals.'
              : '依修正版企劃架構試算階段一到府診斷折抵、階段二連網設定（最高 15 台 $3,200 封頂），並體驗 Home++ 全屋智慧照明與門市電器租賃方案。'}
          </p>
        </div>

        {/* Stage 1 & Stage 2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          {/* Stage 1: Consultation & Survey */}
          <div className="lg:col-span-5 rounded-xl border border-emerald-900/60 bg-[#182924] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-300 mb-1">
                {isEn ? 'Stage 1 · Consultation & Home Survey' : '階段一 · 諮詢與到府診斷'}
              </p>
              <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                {isEn
                  ? 'Free Online/Store Consult · Home Survey Offset'
                  : '線上／門市免費諮詢 · 到府診斷折抵'}
              </h3>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2.5 border-b border-emerald-900/60">
                  <span className="text-slate-200 font-medium">
                    {isEn ? 'Online 3-Min Quiz / In-Store Consult' : '線上 3 分鐘問診 / 門市初步諮詢'}
                  </span>
                  <span className="font-bold text-emerald-300 tabular-nums">
                    {isEn ? 'Free NT$ 0' : '免費 NT$ 0'}
                  </span>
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
                      <span className="font-semibold text-white">
                        {isEn ? 'Schedule On-Site Home Survey' : '安排專業人員到府診斷'}
                      </span>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isEn
                          ? 'Inspect room layout, Wi-Fi coverage, electrical load & compatibility'
                          : '確認居家空間、網路環境、電力配置及既有設備相容性'}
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
                      <span
                        className={`font-semibold ${
                          needOnSiteSurvey ? 'text-white' : 'text-slate-500'
                        }`}
                      >
                        {isEn
                          ? 'Qualifying Purchase or Setup ≥ NT$ 2,500'
                          : '後續購買符合條件商品或設定滿 $2,500'}
                      </span>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isEn
                          ? 'Fully waives the $800 home survey fee'
                          : '符合門檻即可全額折抵到府診斷費 $800'}
                      </p>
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
                  {isEn
                    ? 'Energy Subsidies, Tax Refunds & Elder Care Info'
                    : '節能補助、貨物稅退稅與高齡照護資源資訊'}
                </p>
                {isEn
                  ? 'For eligible customers, advisors share guidance on energy appliance subsidies, commodity tax rebates, and elder care resources subject to official agency regulations.'
                  : '針對符合資格的顧客，顧問提供節能家電補助、貨物稅退稅及相關高齡照護資源資訊引導；實際申請資格與金額均依主管機關規定辦理。'}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-emerald-900/60 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">
                {isEn ? 'Survey Fee Subtotal' : '到府診斷費小計'}
              </span>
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
                  <p className="text-xs font-semibold text-emerald-300 mb-1">
                    {isEn
                      ? 'Stage 2 · Smart Appliance Pairing Service'
                      : '階段二 · 智慧家電連網設定服務'}
                  </p>
                  <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                    {isEn
                      ? 'Whole-Home Pairing Estimator (15-Device Cap)'
                      : '全屋連網設定費試算（單次上限 15 台）'}
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-300 tabular-nums">
                  {isEn
                    ? 'Base $1,200 (5 units) · +$200/unit · Max $3,200'
                    : '基礎 $1,200（含 5 台）· 每增 1 台 +$200 · 最高 $3,200'}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                {isEn
                  ? 'Includes appliance networking, voice assistant linking, and automation scenes. Cross-brand pairing is limited to Matter or compatible devices verified beforehand.'
                  : '協助顧客完成智慧家電連網、語音助理及情境自動化設定。跨品牌整合以支援 Matter 或其他相容技術的設備為限，並於服務前確認相容性。'}
              </p>

              {/* Device Count Control */}
              <div className="mt-6 p-5 rounded-xl bg-[#12201C] border border-emerald-900/70">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="device-count-range"
                      className="text-sm font-semibold text-white"
                    >
                      {isEn ? 'Devices to Pair & Configure' : '預計連網設定之智慧家電設備數'}
                    </label>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {deviceCount <= 5
                        ? isEn
                          ? 'Covered within 5-device base fee ($1,200)'
                          : '目前在 5 台基礎費用（$1,200）涵蓋範圍內'
                        : isAtMaxLimit
                        ? isEn
                          ? `5 base + ${extraDevices} extra (at 15-device / $3,200 standard visit cap)`
                          : `基礎 5 台 + 額外 ${extraDevices} 台（已達單次標準服務上限 15 台 / $3,200）`
                        : isEn
                        ? `5 base ($1,200) + ${extraDevices} extra × $200`
                        : `基礎 5 台（$1,200）+ 額外 ${extraDevices} 台 × $200`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={isEn ? 'Decrease device count' : '減少連網裝置數'}
                      onClick={() => setDeviceCount((c) => Math.max(1, c - 1))}
                      disabled={deviceCount <= 1}
                      className="btn-float w-10 h-10 inline-flex items-center justify-center rounded-lg border border-emerald-800 bg-[#182924] text-white hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-20 text-center text-xl font-bold font-mono-num text-white">
                      {deviceCount} {isEn ? 'units' : '台'}
                    </span>
                    <button
                      type="button"
                      aria-label={isEn ? 'Increase device count' : '增加連網裝置數'}
                      onClick={() => setDeviceCount((c) => Math.min(15, c + 1))}
                      disabled={deviceCount >= 15}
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
                  max={15}
                  value={deviceCount}
                  onChange={(e) => setDeviceCount(Number(e.target.value))}
                  className="w-full smart-slider"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2 tabular-nums">
                  <span>{isEn ? '1 unit' : '1 台'}</span>
                  <span>{isEn ? '5 ($1,200 Base)' : '5 台（基礎 $1,200）'}</span>
                  <span>{isEn ? '10 ($2,200)' : '10 台（$2,200）'}</span>
                  <span>{isEn ? '15 ($3,200 Cap)' : '15 台（上限 $3,200）'}</span>
                </div>
              </div>

              {/* Calculation Formula Breakdown */}
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Base Fee (≤5 units)' : '基礎設定費（含 5 台）'}
                  </p>
                  <p className="mt-1 text-base font-bold text-white tabular-nums">NT$ 1,200</p>
                </div>
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">
                    {isEn ? `Extra (${extraDevices} units)` : `加購台數費（${extraDevices} 台）`}
                  </p>
                  <p className="mt-1 text-base font-bold text-white tabular-nums">
                    NT$ {(extraDevices * 200).toLocaleString('zh-TW')}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-[#12201C] border border-emerald-900/70">
                  <p className="text-xs text-slate-400">
                    {isEn ? 'Per-Visit Cap' : '單次服務上限'}
                  </p>
                  <p className="mt-1 text-base font-bold text-emerald-300 tabular-nums">
                    {isEn ? '15 units / $3,200' : '15 台 / $3,200'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-emerald-900/60 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-sm font-medium text-slate-300">
                  {isEn ? 'Survey + Pairing Service Total' : '到府診斷 + 全屋連網設定合計'}
                </span>
                <p className="text-xs text-slate-400 tabular-nums">
                  {isEn
                    ? `Survey NT$ ${surveyFee.toLocaleString('zh-TW')} + Pairing NT$ ${setupFee.toLocaleString('zh-TW')}`
                    : `到府診斷 NT$ ${surveyFee.toLocaleString('zh-TW')} + 連網設定 NT$ ${setupFee.toLocaleString('zh-TW')}`}
                </p>
              </div>
              <span className="text-2xl font-bold text-white tabular-nums">
                NT$ {oneTimeServiceTotal.toLocaleString('zh-TW')}
              </span>
            </div>
          </div>
        </div>

        {/* Stage 3: Home++ Lighting + Appliance Rental */}
        <div className="rounded-xl border border-emerald-900/60 bg-[#182924] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-emerald-900/60">
            <div>
              <p className="text-xs font-semibold text-emerald-300 mb-1">
                {isEn
                  ? 'Initiative 3 · Diversified Revenue & Partner Integration'
                  : '創意三 · 多元收益與異業整合商業模式'}
              </p>
              <h3
                className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}
              >
                {isEn
                  ? 'Home++ Smart Lighting Integration & Store AV Rentals'
                  : 'Home++ 全屋智慧照明整合 & 門市電器租賃試算'}
              </h3>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#12201C] border border-emerald-900/70 rounded-lg">
              <button
                type="button"
                onClick={() => setStage3Tab('lighting')}
                className={`btn-float inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  stage3Tab === 'lighting'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Lightbulb className="w-4 h-4 shrink-0" />
                {isEn ? 'Plan 1: Home++ Smart Lighting' : '方案一：Home++ 全屋智慧照明'}
              </button>
              <button
                type="button"
                onClick={() => setStage3Tab('rental')}
                className={`btn-float inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  stage3Tab === 'rental'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Speaker className="w-4 h-4 shrink-0" />
                {isEn ? 'Plan 2: Store AV Rentals' : '方案二：門市電器租賃服務'}
              </button>
            </div>
          </div>

          {stage3Tab === 'lighting' ? (
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {lightingCategories.map((cat) => {
                  const selected = cat.id === activeLighting.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedLightingId(cat.id)}
                      className={`btn-float text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#12201C] border-[#2DD4BF] ring-1 ring-[#2DD4BF]/50'
                          : 'bg-[#12201C]/70 border-emerald-900/70 hover:border-emerald-700'
                      }`}
                    >
                      <p className="text-xs font-semibold text-emerald-300">{cat.subtitle}</p>
                      <h4 className="text-lg font-bold text-white mt-1">{cat.title}</h4>
                      <p className="text-xs text-slate-300 mt-1">{cat.target}</p>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 p-5 rounded-xl bg-[#12201C] border border-emerald-900/70">
                  <h4 className="text-base font-bold text-white">
                    {isEn
                      ? `${activeLighting.title} — Scope & Installation Warranty`
                      : `${activeLighting.title} — 整合範圍與施工保障`}
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                    {activeLighting.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#5EEAD4] mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-4 border-t border-emerald-900/60 text-xs sm:text-sm text-emerald-200">
                    {isEn
                      ? `Standard Workflow: ${activeLighting.workflowNote}`
                      : `標準作業流程：${activeLighting.workflowNote}`}
                  </div>
                </div>

                <div className="lg:col-span-5 p-5 rounded-xl bg-[#12201C] border border-emerald-900/70 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-emerald-300 mb-1">
                      {isEn ? 'Partner Collaboration & Governance' : '異業協作與收益治理機制'}
                    </p>
                    <h4 className="text-base font-bold text-white">
                      {isEn ? 'Joint Home Survey · Unified Contract' : '合作廠商共同場勘 · 統一合約交易'}
                    </h4>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {isEn
                        ? 'Stores handle showcase and booking, while partner lighting/interior designers and our engineers conduct a joint home survey.'
                        : '由門市提供商品展示與需求預約，合作專業照明廠商與室內設計業者指派設計師，並由全國電子工程專員共同到府場勘。'}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-[#182924] border border-emerald-900/60">
                        <p className="text-slate-400">{isEn ? 'Protection' : '合作保障'}</p>
                        <p className="font-semibold text-white mt-0.5">
                          {isEn
                            ? 'Unified quotes & logs prevent off-book deals'
                            : '統一報價與正式交易紀錄，杜絕私下交易'}
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#182924] border border-emerald-900/60">
                        <p className="text-slate-400">{isEn ? 'Revenue Model' : '收益來源'}</p>
                        <p className="font-semibold text-white mt-0.5">
                          {isEn
                            ? 'Product margin, project fee & annual contracts'
                            : '商品毛利、工程抽成與長期合作契約'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 pt-3 border-t border-emerald-900/60 text-xs text-slate-300">
                    {isEn
                      ? `Pricing: ${activeLighting.estimatedRange}`
                      : `計價方式：${activeLighting.estimatedRange}`}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {rentalItems.map((item) => {
                    const selected = item.id === activeRentalItem.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedRentalId(item.id)}
                        className={`btn-float text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#12201C] border-[#2DD4BF] ring-1 ring-[#2DD4BF]/50'
                            : 'bg-[#12201C]/70 border-emerald-900/70 hover:border-emerald-700'
                        }`}
                      >
                        <p className="text-sm font-bold text-white">{item.name}</p>
                        <p className="text-xs text-slate-400 mt-1">{item.spec}</p>
                        <div className="mt-3 flex items-baseline justify-between text-xs tabular-nums">
                          <span className="text-emerald-300 font-semibold">
                            {isEn
                              ? `$${item.singleDayRate}/day · $${item.monthlyRate.toLocaleString('en-US')}/mo`
                              : `單次 $${item.singleDayRate}/日 · 月租 $${item.monthlyRate.toLocaleString('zh-TW')}/月`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 rounded-xl bg-[#12201C] border border-emerald-900/70 space-y-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-2">
                      {isEn ? 'Select Rental Plan' : '選擇租賃方案類型'}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'single', label: isEn ? 'Single (Daily)' : '單次租賃（計日）' },
                          { id: 'monthly', label: isEn ? 'Monthly Plan' : '月租方案（計月）' },
                          { id: 'corporate', label: isEn ? 'Corporate Annual' : '企業年度契約' },
                        ] as { id: RentalMode; label: string }[]
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => {
                            setRentalMode(mode.id);
                            setRentalDuration(mode.id === 'single' ? 2 : 1);
                          }}
                          className={`btn-float py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                            rentalMode === mode.id
                              ? 'bg-[#0F766E] border-[#2DD4BF] text-white'
                              : 'bg-[#182924] border-emerald-900/70 text-slate-300'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                        <span>{isEn ? 'Quantity' : '租借組數'}</span>
                        <span className="font-bold text-white tabular-nums">
                          {rentalUnits} {isEn ? 'sets' : '組'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={5}
                        value={rentalUnits}
                        onChange={(e) => setRentalUnits(Number(e.target.value))}
                        className="w-full smart-slider"
                      />
                    </div>

                    {rentalMode !== 'corporate' ? (
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                          <span>
                            {rentalMode === 'single'
                              ? isEn
                                ? 'Days'
                                : '租借天數'
                              : isEn
                              ? 'Months'
                              : '租借月數'}
                          </span>
                          <span className="font-bold text-white tabular-nums">
                            {rentalDuration}{' '}
                            {rentalMode === 'single'
                              ? isEn
                                ? 'days'
                                : '天'
                              : isEn
                              ? 'months'
                              : '個月'}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={rentalMode === 'single' ? 14 : 12}
                          value={rentalDuration}
                          onChange={(e) => setRentalDuration(Number(e.target.value))}
                          className="w-full smart-slider"
                        />
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-[#182924] border border-emerald-900/60 text-xs text-emerald-200">
                        {isEn
                          ? 'Enterprise annual contracts are custom-quoted by event frequency (right panel shows sample annual estimate).'
                          : '企業與團體年度長期契約另依活動頻次客製報價（右方以年約參考試算）。'}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-xl bg-[#12201C] border border-emerald-900/70 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-emerald-300 mb-1">
                    {isEn
                      ? 'Digital Booking · Store Pickup · QC Inspection'
                      : '數位預約 · 門市取還 · 設備點檢'}
                  </p>
                  <h4 className="text-lg font-bold text-white">{activeRentalItem.name}</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    {isEn
                      ? 'Serving buskers, park shows, campus events, and senior community clubs; large concert staging is handled by specialized partners.'
                      : '服務街頭藝人、公園表演、校園活動、社區組織及銀髮團康活動；大型演唱會及舞台工程則由具備專業能力之合作廠商執行。'}
                  </p>

                  <div className="mt-5 space-y-2.5 text-sm border-t border-emerald-900/60 pt-4">
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        {isEn ? 'Estimated Rental Fee (Sample Rate)' : '預估租金費用（參考費率）'}
                      </span>
                      <span className="font-bold text-emerald-300 tabular-nums">
                        NT$ {rentalEstimatedFee.toLocaleString('zh-TW')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">
                        {isEn
                          ? `Refundable Deposit (${rentalUnits} sets)`
                          : `可退還設備押金（${rentalUnits} 組）`}
                      </span>
                      <span className="font-semibold text-white tabular-nums">
                        NT$ {totalDeposit.toLocaleString('zh-TW')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-emerald-900/60">
                  <p className="text-xs text-slate-400">
                    {isEn
                      ? 'Note: Sample prototype rates shown; final deposit, equipment inspection, and safety rules follow store rental agreements.'
                      : '註：上述金額為租賃原型參考費率，實際租金與押金規範依門市現場公告及租賃合約為準；取還時須配合設備檢查與安全使用確認。'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PoC Scope, Budget & KPI Summary + Governance Rules */}
          <div className="mt-8 pt-6 border-t border-emerald-900/60 space-y-6">
            <div className="p-5 rounded-xl bg-[#12201C] border border-emerald-900/70">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
                <div>
                  <h4 className="text-sm font-bold text-emerald-200">
                    {isEn ? 'Pilot PoC Scope & Target KPIs' : '初期試營運（PoC）規劃與試營運 KPI 目標'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">{pocSummary.scope}</p>
                </div>
                <div className="text-left lg:text-right">
                  <span className="text-xs text-slate-400">
                    {isEn ? '3 Stores × 3-Month Est. Budget' : '3 間門市 × 3 個月初步假設預算'}
                  </span>
                  <p className="text-sm font-bold text-white tabular-nums">
                    {isEn ? 'NT$ 5.6342M (incl. 10% reserve)' : '563.42 萬元（含 10% 風險預備金）'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {pocSummary.kpis.map((kpi) => (
                  <div
                    key={kpi}
                    className="p-2.5 rounded-lg bg-[#182924] border border-emerald-900/60 text-xs font-medium text-slate-200 text-center tabular-nums"
                  >
                    {kpi}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-400">{pocSummary.disclaimer}</p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-emerald-200 mb-3">
                {isEn ? 'Service Governance & Compliance Notes' : '服務執行規範與風險治理提醒'}
              </h4>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm text-slate-300 list-decimal pl-5">
                {governanceNotes.map((rule) => (
                  <li key={rule} className="leading-relaxed">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Page Footer Navigation */}
        <div className="mt-8 pt-6 border-t border-emerald-900/50 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('planner')}
            className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#182924] border border-emerald-800/70 hover:border-[#2DD4BF] rounded-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to Planner' : '返回互動體驗'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="btn-float inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
          >
            {isEn ? 'Book Store Advisor' : '前往門市顧問預約'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
