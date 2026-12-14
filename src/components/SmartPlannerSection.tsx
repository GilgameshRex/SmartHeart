import { ArrowLeft, ArrowRight, Check, Copy, Minus, Plus, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  getExperiencePackages,
  getQuizOptions,
  PackageKey,
  QuizState,
} from '../data/smartHeartData';
import { speakText } from '../utils/speech';

export type PlannerAddOnChoice = 'none' | 'lighting_elder' | 'lighting_whole' | 'rental_audio';

interface SmartPlannerSectionProps {
  seniorMode: boolean;
  externalConfig: {
    packageKey: PackageKey;
    quiz: QuizState;
    version: number;
  };
  onSyncToPricing: (deviceCount: number, hardwareSubtotal: number, addOnChoice: PlannerAddOnChoice) => void;
}

const STEP_LABELS_BY_LANG = {
  zh: [
    'Step 1 · 房型與成員',
    'Step 2 · 選擇體驗包',
    'Step 3 · 設備與情境模擬',
    'Step 4 · 一鍵生成報價單',
  ],
  en: [
    'Step 1 · Layout & Household',
    'Step 2 · Select Package',
    'Step 3 · Devices & Scenes',
    'Step 4 · Instant Quote',
  ],
};

export function calculateSetupFee(deviceCount: number): number {
  if (deviceCount <= 0) return 0;
  if (deviceCount <= 5) return 1200;
  return Math.min(3200, 1200 + (Math.min(deviceCount, 15) - 5) * 200);
}

export default function SmartPlannerSection({
  seniorMode,
  externalConfig,
  onSyncToPricing,
}: SmartPlannerSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const packagesMap = getExperiencePackages(lang);
  const quizOptions = getQuizOptions(lang);
  const stepLabels = STEP_LABELS_BY_LANG[lang];

  const [step, setStep] = useState<number>(1);
  const [homeType, setHomeType] = useState<string>(externalConfig.quiz.homeType);
  const [household, setHousehold] = useState<string>(externalConfig.quiz.household);
  const [budget, setBudget] = useState<string>(externalConfig.quiz.budget);
  const [pkgKey, setPkgKey] = useState<PackageKey>(externalConfig.packageKey);
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    packagesMap[externalConfig.packageKey].devices.forEach((d) => {
      initial[d.id] = d.defaultQty;
    });
    return initial;
  });
  const [activeScriptId, setActiveScriptId] = useState<string>(
    packagesMap[externalConfig.packageKey].scripts[0].id
  );
  const [includeHomeSurvey, setIncludeHomeSurvey] = useState<boolean>(true);
  const [addOnChoice, setAddOnChoice] = useState<PlannerAddOnChoice>('lighting_elder');
  const [copied, setCopied] = useState(false);

  const resetQuantitiesForPackage = (key: PackageKey) => {
    const next: Record<string, number> = {};
    packagesMap[key].devices.forEach((d) => {
      next[d.id] = d.defaultQty;
    });
    setQuantities(next);
    setActiveScriptId(packagesMap[key].scripts[0].id);
  };

  useEffect(() => {
    if (externalConfig.version > 0) {
      setHomeType(externalConfig.quiz.homeType);
      setHousehold(externalConfig.quiz.household);
      setBudget(externalConfig.quiz.budget);
      setPkgKey(externalConfig.packageKey);
      const next: Record<string, number> = {};
      packagesMap[externalConfig.packageKey].devices.forEach((d) => {
        next[d.id] = d.defaultQty;
      });
      setQuantities(next);
      setActiveScriptId(packagesMap[externalConfig.packageKey].scripts[0].id);
      setStep(3);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalConfig]);

  const currentPkg = packagesMap[pkgKey];
  const currentScript =
    currentPkg.scripts.find((s) => s.id === activeScriptId) ?? currentPkg.scripts[0];

  const totalDeviceCount = currentPkg.devices.reduce(
    (sum, d) => sum + (quantities[d.id] ?? 0),
    0
  );
  const hardwareSubtotal = currentPkg.devices.reduce(
    (sum, d) => sum + d.unitPrice * (quantities[d.id] ?? 0),
    0
  );
  const setupFee = calculateSetupFee(totalDeviceCount);
  const qualifiesSurveyOffset = hardwareSubtotal + setupFee >= 2500;
  const surveyFeeNet = !includeHomeSurvey ? 0 : qualifiesSurveyOffset ? 0 : 800;

  const oneTimeTotal = hardwareSubtotal + setupFee + surveyFeeNet;

  const handleSelectPackage = (key: PackageKey) => {
    setPkgKey(key);
    resetQuantitiesForPackage(key);
  };

  const adjustQty = (deviceId: string, delta: number, maxQty: number) => {
    setQuantities((prev) => {
      const current = prev[deviceId] ?? 0;
      const next = Math.max(0, Math.min(maxQty, current + delta));
      return { ...prev, [deviceId]: next };
    });
  };

  const handleCopyQuote = async () => {
    const homeLabel = quizOptions.homeTypes.find((h) => h.id === homeType)?.label ?? '';
    const memberLabel = quizOptions.households.find((h) => h.id === household)?.label ?? '';
    const lines = isEn
      ? [
          `[SmartPlanner Quote Summary]`,
          `Home & Household: ${homeLabel} · ${memberLabel}`,
          `Selected Package: ${currentPkg.title}`,
          `Devices (${totalDeviceCount} units):`,
          ...currentPkg.devices
            .filter((d) => (quantities[d.id] ?? 0) > 0)
            .map(
              (d) =>
                `- ${d.name} x${quantities[d.id]} = NT$ ${(
                  d.unitPrice * (quantities[d.id] ?? 0)
                ).toLocaleString('en-US')}`
            ),
          `Hardware Subtotal: NT$ ${hardwareSubtotal.toLocaleString('en-US')}`,
          `Pairing & Setup (15-device / $3,200 cap): NT$ ${setupFee.toLocaleString('en-US')}`,
          `On-Site Survey: ${
            !includeHomeSurvey
              ? 'Not included'
              : qualifiesSurveyOffset
              ? 'NT$ 0 (Waived ≥ $2,500)'
              : 'NT$ 800'
          }`,
          `Estimated Total: NT$ ${oneTimeTotal.toLocaleString('en-US')}`,
        ].join('\n')
      : [
          `【SmartPlanner 智慧生活試算報價單】`,
          `空間配置：${homeLabel} · ${memberLabel}`,
          `體驗方案：${currentPkg.title}`,
          `裝置清單（共 ${totalDeviceCount} 台）：`,
          ...currentPkg.devices
            .filter((d) => (quantities[d.id] ?? 0) > 0)
            .map(
              (d) =>
                `- ${d.name} x${quantities[d.id]} = NT$ ${(
                  d.unitPrice * (quantities[d.id] ?? 0)
                ).toLocaleString('zh-TW')}`
            ),
          `硬體預估小計：NT$ ${hardwareSubtotal.toLocaleString('zh-TW')}`,
          `智慧家電連網設定費（上限 15 台 / $3,200）：NT$ ${setupFee.toLocaleString('zh-TW')}`,
          `到府診斷費：${
            !includeHomeSurvey
              ? '未加購'
              : qualifiesSurveyOffset
              ? 'NT$ 0（滿 $2,500 已折抵 $800）'
              : 'NT$ 800'
          }`,
          `本次商品與連網設定總計：NT$ ${oneTimeTotal.toLocaleString('zh-TW')}`,
        ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="planner"
      className="py-16 lg:py-20 bg-[#131C2B] text-slate-100 border-b border-slate-700/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-sky-300 mb-2">
              {isEn ? 'SmartPlanner Store Copilot Simulator' : 'SmartPlanner 門市 Copilot 互動體驗'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isEn
                ? '4-Step Guided Tablet Flow: Configure Devices, Preview Scenes & Quote'
                : '4 步模擬門市顧問平板：配置設備、預覽腳本與即時報價'}
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            {isEn
              ? 'Explore side-by-side with an in-store advisor or plan your room devices and budget at home.'
              : '在門市由顧問與您共看螢幕操作，也能在家先試算房間需要幾台設備與整體預算。'}
          </p>
        </div>

        {/* 4-Step Progress Bar */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-6"
          role="tablist"
          aria-label={isEn ? 'SmartPlanner Steps' : 'SmartPlanner 步驟'}
        >
          {stepLabels.map((label, index) => {
            const stepNum = index + 1;
            const active = step === stepNum;
            const completed = step > stepNum;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStep(stepNum)}
                className={`btn-float px-4 py-3 rounded-lg border text-left text-sm font-semibold whitespace-nowrap truncate cursor-pointer ${
                  active
                    ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                    : completed
                    ? 'bg-[#1B2638] text-[#5EEAD4] border-teal-700/60 hover:border-[#2DD4BF]'
                    : 'bg-[#1B2638] text-slate-300 border-slate-700/80 hover:border-sky-400/50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Main Workspace Frame */}
        <div className="bg-[#1B2638] rounded-xl border border-slate-700/80 p-6 sm:p-8">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                  {isEn
                    ? 'Step 1: Confirm Space, Household & Target Budget'
                    : 'Step 1：確認空間坪數、居住成員與預期預算'}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  {isEn
                    ? 'SmartPlanner uses these three inputs to suggest suitable packages and device counts.'
                    : 'SmartPlanner 會根據這三項條件為您建議合適的體驗包與建議設備數量。'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-sky-200 mb-2">
                    {isEn ? 'Home Layout' : '居住房型'}
                  </label>
                  <div className="space-y-2">
                    {quizOptions.homeTypes.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHomeType(opt.id)}
                        className={`btn-float w-full text-left px-4 py-3 rounded-lg border text-sm cursor-pointer ${
                          homeType === opt.id
                            ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60 font-semibold'
                            : 'bg-[#141E2E] text-slate-200 border-slate-700/70 hover:border-sky-400/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-200 mb-2">
                    {isEn ? 'Household' : '成員結構'}
                  </label>
                  <div className="space-y-2">
                    {quizOptions.households.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setHousehold(opt.id)}
                        className={`btn-float w-full text-left px-4 py-3 rounded-lg border text-sm cursor-pointer ${
                          household === opt.id
                            ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60 font-semibold'
                            : 'bg-[#141E2E] text-slate-200 border-slate-700/70 hover:border-sky-400/60'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-sky-200 mb-2">
                    {isEn ? 'Budget Range' : '預算範圍'}
                  </label>
                  <div className="space-y-2">
                    {quizOptions.budgets.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBudget(opt.id)}
                        className={`btn-float w-full text-left px-4 py-3 rounded-lg border text-sm cursor-pointer ${
                          budget === opt.id
                            ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60 font-semibold'
                            : 'bg-[#141E2E] text-slate-200 border-slate-700/70 hover:border-sky-400/60'
                        }`}
                      >
                        <span className="tabular-nums">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/70 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-float inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                >
                  {isEn ? 'Next: Select Experience Package' : '下一步：選擇核心體驗包'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                  {isEn
                    ? 'Step 2: Choose Your Priority Experience Package'
                    : 'Step 2：選擇想要優先體驗的生活包'}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  {isEn
                    ? 'Pick a scenario package to inspect recommended devices, room placement, and automation scripts.'
                    : '切換不同體驗包，下一步即可檢視實際設備清單、居家空間配置與情境腳本。'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {(['elder', 'eco', 'ent'] as PackageKey[]).map((key) => {
                  const pkg = packagesMap[key];
                  const active = pkgKey === key;
                  const estTotal = pkg.devices.reduce((s, d) => s + d.unitPrice * d.defaultQty, 0);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPackage(key)}
                      className={`btn-float text-left p-5 rounded-xl border flex flex-col justify-between cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                          : 'bg-[#141E2E] text-slate-200 border-slate-700/70 hover:border-sky-400/60'
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-medium ${active ? 'text-teal-100' : 'text-[#5EEAD4]'}`}>
                          {pkg.subtitle}
                        </p>
                        <h4 className="mt-1.5 text-lg font-bold text-white">{pkg.title}</h4>
                        <p className={`mt-2 text-sm leading-relaxed ${active ? 'text-teal-50' : 'text-slate-300'}`}>
                          {pkg.baseSummary}
                        </p>
                      </div>

                      <div className={`mt-5 pt-4 border-t ${active ? 'border-teal-500/40' : 'border-slate-700/70'}`}>
                        <p className={`text-xs ${active ? 'text-teal-100/90' : 'text-slate-400'}`}>
                          {pkg.targetAudience}
                        </p>
                        <p className="mt-1 text-base font-bold text-white tabular-nums">
                          {isEn
                            ? `Standard Setup ~NT$ ${estTotal.toLocaleString('en-US')}`
                            : `標準配置約 NT$ ${estTotal.toLocaleString('zh-TW')}`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-700/70 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-float inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#141E2E] border border-slate-700 hover:border-slate-500 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {isEn ? 'Previous' : '上一步'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-float inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                >
                  {isEn ? 'Next: Preview Devices & Scenes' : '下一步：預覽設備清單與情境腳本'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                    {isEn
                      ? `Step 3: ${currentPkg.title} — Devices & Automation`
                      : `Step 3：${currentPkg.title} — 設備清單與自動化情境預覽`}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {isEn
                      ? 'Adjust quantities freely and click scene buttons to preview connected home triggers.'
                      : '可自由增減各設備台數，並點擊右側腳本模擬不同時段的居家連動狀態。'}
                  </p>
                </div>
                <div className="text-sm font-semibold text-[#5EEAD4] tabular-nums whitespace-nowrap shrink-0">
                  {isEn
                    ? `${totalDeviceCount} devices · Hardware NT$ ${hardwareSubtotal.toLocaleString('en-US')}`
                    : `已選 ${totalDeviceCount} 台裝置 · 硬體小計 NT$ ${hardwareSubtotal.toLocaleString('zh-TW')}`}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-3">
                  {currentPkg.devices.map((device) => {
                    const qty = quantities[device.id] ?? 0;
                    const isHighlighted = currentScript.activeRoomIds.includes(device.id) && qty > 0;
                    return (
                      <div
                        key={device.id}
                        className={`p-4 rounded-lg border transition-colors ${
                          isHighlighted
                            ? 'bg-[#132E35] border-[#2DD4BF]/60'
                            : 'bg-[#141E2E] border-slate-700/70'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <span>{device.room}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {isEn ? 'Unit ' : '單價 '}NT$ {device.unitPrice.toLocaleString('zh-TW')}
                              </span>
                            </div>
                            <h4 className="mt-0.5 text-base font-bold text-white">{device.name}</h4>
                            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">{device.role}</p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              aria-label={isEn ? `Decrease ${device.name}` : `減少 ${device.name} 數量`}
                              onClick={() => adjustQty(device.id, -1, device.maxQty)}
                              disabled={qty <= 0}
                              className="btn-float w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-600 bg-[#0F172A] text-slate-200 hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-7 text-center font-semibold font-mono-num text-base text-white">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={isEn ? `Increase ${device.name}` : `增加 ${device.name} 數量`}
                              onClick={() => adjustQty(device.id, 1, device.maxQty)}
                              disabled={qty >= device.maxQty}
                              className="btn-float w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-600 bg-[#0F172A] text-slate-200 hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="p-5 rounded-xl bg-[#141E2E] border border-slate-700/70">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-sm font-bold text-white">
                        {isEn ? 'Automation Scenes & Room Map' : '智慧情境腳本與擺設示意'}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {currentPkg.scripts.map((sc) => (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => setActiveScriptId(sc.id)}
                            className={`btn-float px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                              currentScript.id === sc.id
                                ? 'bg-[#0F766E] text-white'
                                : 'bg-[#0F172A] border border-slate-700 text-slate-300 hover:border-[#2DD4BF]'
                            }`}
                          >
                            {sc.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#0E1624] border border-slate-700/80 p-3">
                      <svg
                        viewBox="0 0 380 180"
                        className="w-full h-auto"
                        role="img"
                        aria-label={isEn ? 'Smart appliance layout' : '智慧家電空間配置模擬'}
                      >
                        <rect x="10" y="10" width="360" height="160" rx="6" fill="#131D2D" stroke="#334155" strokeWidth="1.5" />
                        <line x1="150" y1="10" x2="150" y2="105" stroke="#334155" strokeWidth="1.2" />
                        <line x1="10" y1="105" x2="110" y2="105" stroke="#334155" strokeWidth="1.2" />
                        <line x1="250" y1="105" x2="370" y2="105" stroke="#334155" strokeWidth="1.2" />
                        <text x="20" y="27" fontSize="10" fill="#94A3B8">{isEn ? 'Bedroom' : '臥室／起居區'}</text>
                        <text x="162" y="27" fontSize="10" fill="#94A3B8">{isEn ? 'Living Zone' : '客廳連動主區'}</text>
                        <text x="20" y="122" fontSize="10" fill="#94A3B8">{isEn ? 'Entry' : '玄關'}</text>
                        <text x="262" y="122" fontSize="10" fill="#94A3B8">{isEn ? 'Bath / Study' : '衛浴／書房'}</text>

                        {currentPkg.devices.map((device) => {
                          const qty = quantities[device.id] ?? 0;
                          if (qty === 0) return null;
                          const active = currentScript.activeRoomIds.includes(device.id);
                          const x = device.coords.x * 3.5 + 12;
                          const y = device.coords.y * 1.65 + 12;
                          return (
                            <g key={device.id}>
                              <circle cx={x} cy={y} r={active ? 8 : 5.5} fill={active ? '#2DD4BF' : '#64748B'} />
                              {active && (
                                <circle
                                  cx={x}
                                  cy={y}
                                  r={13}
                                  fill="none"
                                  stroke="#2DD4BF"
                                  strokeOpacity="0.4"
                                  strokeWidth="1.5"
                                />
                              )}
                              <rect
                                x={x - 42}
                                y={y + 12}
                                width="84"
                                height="20"
                                rx="4"
                                fill="#1E293B"
                                stroke={active ? '#2DD4BF' : '#475569'}
                                strokeWidth="1"
                              />
                              <text
                                x={x}
                                y={y + 25}
                                textAnchor="middle"
                                fontSize="8"
                                fill="#F8FAFC"
                                fontWeight={active ? '700' : '500'}
                              >
                                {device.room} ({qty})
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="mt-4 space-y-2">
                      <p className="text-xs font-semibold text-[#5EEAD4]">
                        {isEn ? `Trigger: ${currentScript.trigger}` : `觸發條件：${currentScript.trigger}`}
                      </p>
                      <ul className="space-y-1 text-sm text-slate-300 list-disc pl-5">
                        {currentScript.actions.map((act) => (
                          <li key={act}>{act}</li>
                        ))}
                      </ul>
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                        <span>
                          {isEn ? `Voice Example: ${currentScript.voiceExample}` : `語音示範：${currentScript.voiceExample}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakText(currentScript.voiceExample, lang)}
                          className="btn-float inline-flex items-center gap-1 px-2.5 py-1 bg-[#0F172A] border border-slate-700 rounded-md hover:border-[#2DD4BF] text-white font-medium cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#5EEAD4]" />
                          {isEn ? 'Play Voice' : '播放語音'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Large-Font Custom Voice Command Card Preview */}
                  <div className="p-5 rounded-xl bg-[#232018] border border-amber-700/50">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h4 className="text-sm font-bold text-amber-200">
                        {isEn
                          ? 'Included: Large-Font Voice Command Card'
                          : '交付附贈：大型字體客製化語音指令卡預覽'}
                      </h4>
                      <span className="text-xs text-amber-300/80">
                        {isEn ? 'Placed bedside or in living room' : '完工交屋張貼於客廳或床邊'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentPkg.voiceCardCommands.map((cmd) => (
                        <div key={cmd.phrase} className="p-3 rounded-lg bg-[#171510] border border-amber-800/60">
                          <p className="text-base font-bold text-white">{cmd.phrase}</p>
                          <p className="text-xs text-slate-300 mt-0.5">{cmd.effect}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/70 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-float inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#141E2E] border border-slate-700 hover:border-slate-500 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {isEn ? 'Change Package' : '更換體驗包'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="btn-float inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                >
                  {isEn ? 'Next: Generate Quote' : '下一步：生成整合報價單'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl'}`}>
                    {isEn
                      ? 'Step 4: Itemized Quote (Hardware + Survey + Setup Fee)'
                      : 'Step 4：整合報價單試算（硬體 + 到府診斷 + 連網設定費）'}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {isEn
                      ? 'Transparent itemized pricing (cross-brand integration supports Matter or compatible protocols).'
                      : '清楚呈現每項硬體與加值服務費（跨品牌整合以支援 Matter 或相容技術設備為限）。'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#141E2E] border border-slate-700 hover:border-[#2DD4BF] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#5EEAD4]" /> : <Copy className="w-4 h-4" />}
                  {copied
                    ? isEn
                      ? 'Quote Copied'
                      : '已複製報價明細'
                    : isEn
                    ? 'Copy Quote'
                    : '複製報價明細'}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-5">
                  <div className="overflow-hidden rounded-xl border border-slate-700">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead className="bg-[#141E2E] border-b border-slate-700 text-slate-300">
                        <tr>
                          <th className="py-3 px-4 font-semibold">{isEn ? 'Line Item' : '項目明細'}</th>
                          <th className="py-3 px-4 font-semibold text-right">{isEn ? 'Qty / Note' : '數量 / 說明'}</th>
                          <th className="py-3 px-4 font-semibold text-right">{isEn ? 'Subtotal (NT$)' : '小計（NT$）'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/70">
                        {currentPkg.devices
                          .filter((d) => (quantities[d.id] ?? 0) > 0)
                          .map((d) => {
                            const qty = quantities[d.id] ?? 0;
                            return (
                              <tr key={d.id} className="bg-[#182233]">
                                <td className="py-3 px-4 font-medium text-white">{d.name}</td>
                                <td className="py-3 px-4 text-right text-slate-300 tabular-nums">
                                  {qty} {isEn ? 'units' : '台'}
                                </td>
                                <td className="py-3 px-4 text-right font-semibold text-white tabular-nums">
                                  {(d.unitPrice * qty).toLocaleString('zh-TW')}
                                </td>
                              </tr>
                            );
                          })}
                        <tr className="bg-[#141E2E]">
                          <td className="py-3 px-4 font-semibold text-sky-200">
                            {isEn ? 'Stage 1: On-Site Home Survey' : '階段一：到府場勘與全屋評估'}
                          </td>
                          <td className="py-3 px-4 text-right text-xs text-slate-300">
                            {!includeHomeSurvey
                              ? isEn
                                ? 'Not included'
                                : '暫不需到府'
                              : qualifiesSurveyOffset
                              ? isEn
                                ? 'Waived -$800 (order ≥ $2,500)'
                                : '滿 $2,500 全額折抵 -$800'
                              : isEn
                              ? '$800 fee (< $2,500)'
                              : '未滿 $2,500 收取 $800'}
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-white tabular-nums">
                            {surveyFeeNet.toLocaleString('zh-TW')}
                          </td>
                        </tr>
                        <tr className="bg-[#141E2E]">
                          <td className="py-3 px-4 font-semibold text-sky-200">
                            {isEn ? 'Stage 2: Smart Appliance Pairing' : '智慧家電連網設定服務'}
                          </td>
                          <td className="py-3 px-4 text-right text-xs text-slate-300 tabular-nums">
                            {totalDeviceCount === 0
                              ? isEn
                                ? '0 units'
                                : '0 台'
                              : totalDeviceCount <= 5
                              ? isEn
                                ? 'Base pack (≤5)'
                                : '基礎包（5 台內）'
                              : totalDeviceCount > 15
                              ? isEn
                                ? `15-device cap (${totalDeviceCount} selected)`
                                : `單次標準上限 15 台（已選擇 ${totalDeviceCount} 台）`
                              : isEn
                              ? `${totalDeviceCount} devices ($3,200 max)`
                              : `含 ${totalDeviceCount} 台（上限 $3,200）`}
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-white tabular-nums">
                            {setupFee.toLocaleString('zh-TW')}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeHomeSurvey}
                      onChange={(e) => setIncludeHomeSurvey(e.target.checked)}
                      className="w-4 h-4 accent-[#2DD4BF]"
                    />
                    {isEn
                      ? 'Include on-site precision survey ($800, waived on qualifying orders ≥ $2,500)'
                      : '包含「到府精準診斷與相容性評估」（$800，購買符合條件商品或設定滿 $2,500 可折抵）'}
                  </label>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-[#141E2E] border border-slate-700/80 p-6 flex flex-col justify-between space-y-6">
                  <div>
                    <p className="text-sm font-bold text-white mb-3">
                      {isEn ? 'Pair With Integrated Business Services' : '搭配預約：多元收益與異業整合服務'}
                    </p>
                    <div className="space-y-2">
                      {(
                        [
                          {
                            id: 'lighting_elder',
                            label: isEn ? 'Home++ Senior Safety Lighting' : 'Home++ 銀髮安心照明整合',
                            desc: isEn
                              ? 'Motion & night safety lighting with joint designer/engineer survey'
                              : '人體感應、夜間安全照明，設計師與工程專員共同場勘統一報價',
                          },
                          {
                            id: 'lighting_whole',
                            label: isEn ? 'Home++ Whole-Home Smart Lighting' : 'Home++ 全屋智慧照明／情境軌道燈',
                            desc: isEn
                              ? 'Voice & dimming integration under formal contract and sign-off'
                              : '語音控制與智慧調光整合，建立正式契約與施工驗收紀錄',
                          },
                          {
                            id: 'rental_audio',
                            label: isEn ? 'Store AV Equipment Rental' : '門市活動影音電器租賃洽詢',
                            desc: isEn
                              ? 'Portable PA, mics & mixer (single-day, monthly, corporate plans)'
                              : '行動音響、麥克風、混音器（單次／月租／企業年度契約）',
                          },
                          {
                            id: 'none',
                            label: isEn ? 'Hardware & Pairing Only' : '僅評估本次家電與連網設定',
                            desc: isEn
                              ? 'Estimate current hardware and setup fees only'
                              : '單純計算本次硬體與連網設定費用',
                          },
                        ] as { id: PlannerAddOnChoice; label: string; desc: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAddOnChoice(opt.id)}
                          className={`btn-float w-full text-left p-3 rounded-lg border cursor-pointer ${
                            addOnChoice === opt.id
                              ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                              : 'bg-[#1B2638] text-slate-200 border-slate-700 hover:border-sky-400/60'
                          }`}
                        >
                          <p className="text-sm font-semibold">{opt.label}</p>
                          <p className={`text-xs mt-0.5 ${addOnChoice === opt.id ? 'text-teal-100' : 'text-slate-400'}`}>
                            {opt.desc}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-700 space-y-2">
                    <div className="flex justify-between text-sm text-slate-300">
                      <span>{isEn ? 'Estimated Hardware & Setup Total' : '硬體與連網設定預估總計'}</span>
                      <span className="font-bold text-white text-lg tabular-nums">
                        NT$ {oneTimeTotal.toLocaleString('zh-TW')}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>{isEn ? 'Selected Integrated Service' : '加選整合服務'}</span>
                      <span className="font-medium text-[#5EEAD4]">
                        {addOnChoice === 'none'
                          ? isEn
                            ? 'None'
                            : '無'
                          : addOnChoice === 'rental_audio'
                          ? isEn
                            ? 'Store AV Rental'
                            : '門市電器租賃方案'
                          : isEn
                          ? 'Home++ Lighting Survey'
                          : 'Home++ 全屋照明共同場勘'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSyncToPricing(totalDeviceCount, hardwareSubtotal, addOnChoice)}
                      className="btn-float w-full mt-3 px-4 py-3 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                    >
                      {isEn ? 'Open Pricing & Commercial Calculator' : '前往「計費試算」專頁試算'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-700/70 flex justify-start">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-float inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#141E2E] border border-slate-700 hover:border-slate-500 rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {isEn ? 'Adjust Devices & Scenes' : '調整設備與情境'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
