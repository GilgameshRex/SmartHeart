import { ArrowRight, CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {
  evaluateLifestyleProfileByLang,
  getAdvisorNames,
  getExperiencePackages,
  getQuizOptions,
  getStoreLocations,
  PackageKey,
  QuizState,
} from '../data/smartHeartData';
import { speakText } from '../utils/speech';

interface LifeQuizSectionProps {
  fontSize: number;
  onApplyToPlanner: (quiz: QuizState, recommendedPackage: PackageKey) => void;
}

const SCENARIO_CHOICES_BY_LANG: Record<
  'zh' | 'en',
  { key: PackageKey; title: string; hint: string }[]
> = {
  zh: [
    { key: 'elder', title: '銀髮照護與居家安全', hint: '防跌偵測、夜間微光、大字體語音與緊急呼叫' },
    { key: 'eco', title: '節能省電與舒適溫濕', hint: '冷氣除濕連動、待機斷電、電費能源看板' },
    { key: 'ent', title: '智慧影音與情境氛圍', hint: '大電視聲霸連動、燈光切換、一句話劇院模式' },
  ],
  en: [
    { key: 'elder', title: 'Senior Care & Home Safety', hint: 'Motion night lights, smart lock, voice hub & SOS alert' },
    { key: 'eco', title: 'Energy Saving & Comfort', hint: 'AC/dehumidifier automation, standby cutoff & kWh panel' },
    { key: 'ent', title: 'Smart AV & Scene Lighting', hint: '4K TV, soundbar sync, dimming lights & voice cinema' },
  ],
};

const SLOT_OPTIONS_BY_LANG = {
  zh: [
    '平日上午 10:30 – 12:00',
    '平日下午 14:00 – 16:00',
    '週末下午 14:00 – 16:00',
    '週末晚間 18:30 – 20:00',
  ],
  en: [
    'Weekday Morning 10:30 – 12:00',
    'Weekday Afternoon 14:00 – 16:00',
    'Weekend Afternoon 14:00 – 16:00',
    'Weekend Evening 18:30 – 20:00',
  ],
};

export default function LifeQuizSection({
  fontSize,
  onApplyToPlanner,
}: LifeQuizSectionProps) {
  const { user, saveLifestyleCode, saveBooking } = useAuth();
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const seniorMode = fontSize >= 18;

  const quizOptions = getQuizOptions(lang);
  const storeLocations = getStoreLocations(lang);
  const advisorNames = getAdvisorNames(lang);
  const experiencePackages = getExperiencePackages(lang);
  const scenarioChoices = SCENARIO_CHOICES_BY_LANG[lang];
  const slotOptions = SLOT_OPTIONS_BY_LANG[lang];

  const [quiz, setQuiz] = useState<QuizState>({
    homeType: 'two_room',
    household: 'with_elder',
    techComfort: 'beginner',
    budget: 'standard',
    scenarios: ['elder'],
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStoreIdx, setBookingStoreIdx] = useState(0);
  const [bookingSlotIdx, setBookingSlotIdx] = useState(1);
  const [familyProxy, setFamilyProxy] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingResult, setBookingResult] = useState<{
    code: string;
    advisor: string;
    store: string;
    slot: string;
    name: string;
    familyProxy: boolean;
  } | null>(null);

  const profile = evaluateLifestyleProfileByLang(quiz, lang);
  const bookingStore = storeLocations[bookingStoreIdx] ?? storeLocations[0];
  const bookingSlot = slotOptions[bookingSlotIdx] ?? slotOptions[0];

  const toggleScenario = (key: PackageKey) => {
    setQuiz((prev) => {
      const exists = prev.scenarios.includes(key);
      if (exists && prev.scenarios.length === 1) {
        return prev;
      }
      return {
        ...prev,
        scenarios: exists ? prev.scenarios.filter((k) => k !== key) : [...prev.scenarios, key],
      };
    });
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    setBookingResult(null);
    setBookingError('');
    if (user?.emailVerified) {
      void saveLifestyleCode(profile.code).catch((err) => {
        console.error('Could not save lifestyle code:', err);
      });
    }
  };

  const handleReadSummary = () => {
    const text = isEn
      ? `Your lifestyle profile is ${profile.label}. ${profile.summary} Recommended package: ${experiencePackages[profile.recommendedPackage].title}.`
      : `您的生活型態代碼為 ${profile.label}。${profile.summary} 推薦優先體驗 ${experiencePackages[profile.recommendedPackage].title}。`;
    speakText(text, lang);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = bookingName.trim();
    const cleanedPhone = bookingPhone.replace(/[\s-]/g, '');

    if (cleanedName.length < 2) {
      setBookingError(
        isEn ? 'Please enter at least 2 characters for contact name.' : '請輸入至少 2 個字的聯絡稱呼。'
      );
      return;
    }
    if (!/^09\d{8}$|^0\d{8,9}$/.test(cleanedPhone)) {
      setBookingError(
        isEn
          ? 'Please enter a valid Taiwan mobile (e.g. 0912345678) or landline number.'
          : '請輸入正確的台灣手機號碼（如 0912345678）或市話號碼。'
      );
      return;
    }

    setBookingError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `SH-2026-${randomNum}`;
    const advisor = advisorNames[profile.recommendedPackage];
    setBookingResult({
      code,
      advisor,
      store: bookingStore,
      slot: bookingSlot,
      name: cleanedName,
      familyProxy,
    });

    if (user?.emailVerified) {
      void saveBooking({
        bookingCode: code,
        advisor,
        store: bookingStore,
        slot: bookingSlot,
        lifestyleCode: profile.code,
      }).catch((err) => {
        console.error('Could not persist booking to member record:', err);
      });
    }
  };

  const cardTextSize = seniorMode ? 'text-lg' : 'text-base';
  const subTextSize = seniorMode ? 'text-base' : 'text-xs sm:text-sm';

  return (
    <section
      id="quiz"
      className="py-16 lg:py-20 bg-[#1C1A17] text-slate-100 border-b border-amber-900/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-amber-300 mb-2">
              {isEn ? 'Step 01 · 3-Minute Home Lifestyle Quiz' : '第一步 · 約 3 分鐘居家生活情境測驗'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isEn
                ? 'Understand Household & Living Needs First—Phone & Store Support Also Available'
                : '先了解家庭成員與生活需求，不熟悉數位工具也可由門市或電話協助'}
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            {isEn
              ? 'Answer 5 quick questions to receive a tailored lifestyle code, subsidy guidance, and instant Digital City advisor booking.'
              : '完成 5 題生活評估後，立即取得專屬生活型態代碼、補助引導方向，並可直接預約 Digital City 門市顧問。'}
          </p>
        </div>

        {/* Quiz Form or Result View */}
        {!submitted ? (
          <div className="rounded-xl border border-[#3A342B] bg-[#25221D] p-6 sm:p-8 space-y-8">
            {seniorMode && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg bg-[#2C2416] border border-amber-700/60">
                <p className="text-base font-medium text-amber-100">
                  {isEn
                    ? `Large-font friendly mode active (${fontSize}px): tap the button to hear audio instructions.`
                    : `已啟用高齡友善大字與舒適行距（${fontSize}px）：文字放大清晰，也可點擊右側按鈕語音念出題目。`}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      isEn
                        ? 'Welcome to SmartPlanner 3-minute home assessment. Please select your home layout, household members, tech comfort, and priority needs.'
                        : '歡迎使用 SmartPlanner 三分鐘居家問診，請依照家裡的房間大小、居住成員、操作習慣與最在意的需求點選選項。',
                      lang
                    )
                  }
                  className="btn-float inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-amber-100 bg-[#1C1A17] border border-amber-600/60 rounded-lg hover:border-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-amber-300" />
                  {isEn ? 'Read Guide Aloud' : '語音朗讀導引'}
                </button>
              </div>
            )}

            {/* Q1: Home Type */}
            <div>
              <h3 className={`font-bold text-white mb-3 ${seniorMode ? 'text-xl' : 'text-base sm:text-lg'}`}>
                {isEn ? '1. What is your home layout and approximate size?' : '1. 請問目前的居住房型與空間大約是？'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {quizOptions.homeTypes.map((opt) => {
                  const active = quiz.homeType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuiz((prev) => ({ ...prev, homeType: opt.id }))}
                      className={`btn-float text-left p-4 rounded-lg border cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                          : 'bg-[#1C1A17] text-slate-200 border-[#3A342B] hover:border-amber-400/60'
                      }`}
                    >
                      <p className={`font-semibold ${cardTextSize}`}>{opt.label}</p>
                      <p className={`mt-1 ${subTextSize} ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q2: Household */}
            <div>
              <h3 className={`font-bold text-white mb-3 ${seniorMode ? 'text-xl' : 'text-base sm:text-lg'}`}>
                {isEn ? '2. Who lives in the household?' : '2. 家中主要的成員結構為何？'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {quizOptions.households.map((opt) => {
                  const active = quiz.household === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuiz((prev) => ({ ...prev, household: opt.id }))}
                      className={`btn-float text-left p-4 rounded-lg border cursor-pointer ${
                        active
                          ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                          : 'bg-[#1C1A17] text-slate-200 border-[#3A342B] hover:border-amber-400/60'
                      }`}
                    >
                      <p className={`font-semibold ${cardTextSize}`}>{opt.label}</p>
                      <p className={`mt-1 ${subTextSize} ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Q3 & Q4: Tech Comfort & Budget */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className={`font-bold text-white mb-3 ${seniorMode ? 'text-xl' : 'text-base sm:text-lg'}`}>
                  {isEn
                    ? '3. How comfortable are household members with smart tech?'
                    : '3. 平常使用智慧手機或科技產品的熟悉度？'}
                </h3>
                <div className="space-y-2.5">
                  {quizOptions.techComforts.map((opt) => {
                    const active = quiz.techComfort === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQuiz((prev) => ({ ...prev, techComfort: opt.id }))}
                        className={`btn-float w-full text-left p-4 rounded-lg border cursor-pointer ${
                          active
                            ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                            : 'bg-[#1C1A17] text-slate-200 border-[#3A342B] hover:border-amber-400/60'
                        }`}
                      >
                        <p className={`font-semibold ${cardTextSize}`}>{opt.label}</p>
                        <p className={`mt-0.5 ${subTextSize} ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className={`font-bold text-white mb-3 ${seniorMode ? 'text-xl' : 'text-base sm:text-lg'}`}>
                  {isEn ? '4. What is your initial budget range?' : '4. 初步規劃預算區間？'}
                </h3>
                <div className="space-y-2.5">
                  {quizOptions.budgets.map((opt) => {
                    const active = quiz.budget === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setQuiz((prev) => ({ ...prev, budget: opt.id }))}
                        className={`btn-float w-full text-left p-4 rounded-lg border cursor-pointer ${
                          active
                            ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60'
                            : 'bg-[#1C1A17] text-slate-200 border-[#3A342B] hover:border-amber-400/60'
                        }`}
                      >
                        <p className={`font-semibold tabular-nums ${cardTextSize}`}>{opt.label}</p>
                        <p className={`mt-0.5 ${subTextSize} ${active ? 'text-teal-100' : 'text-slate-400'}`}>
                          {opt.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Q5: Core Scenarios */}
            <div>
              <h3 className={`font-bold text-white mb-1 ${seniorMode ? 'text-xl' : 'text-base sm:text-lg'}`}>
                {isEn ? '5. Which priorities matter most? (Multi-select)' : '5. 最想先解決的生活情境？（可複選）'}
              </h3>
              <p className="text-sm text-slate-400 mb-3">
                {isEn
                  ? 'We generate your lifestyle code and recommended SmartPlanner package from your choices'
                  : '系統會依據您的勾選產出專屬生活型態代碼與推薦體驗包'}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {scenarioChoices.map((sc) => {
                  const active = quiz.scenarios.includes(sc.key);
                  return (
                    <button
                      key={sc.key}
                      type="button"
                      onClick={() => toggleScenario(sc.key)}
                      className={`btn-float text-left p-4 rounded-lg border cursor-pointer ${
                        active
                          ? 'bg-[#B45309] text-white border-amber-400/60'
                          : 'bg-[#1C1A17] text-slate-200 border-[#3A342B] hover:border-amber-400/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className={`font-semibold ${cardTextSize}`}>{sc.title}</p>
                        {active && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      </div>
                      <p className={`mt-1 ${subTextSize} ${active ? 'text-amber-100' : 'text-slate-400'}`}>
                        {sc.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#3A342B] flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-300">
                {isEn
                  ? 'Online assessment is 100% free and includes subsidy guidance upon completion.'
                  : '線上問診完全免費，完成後可立即取得專屬代碼與政府補助引導說明。'}
              </p>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="btn-float inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isEn ? 'Generate Lifestyle Code & Plan' : '生成生活型態代碼與推薦方案'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Result & Reservation Panel */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Lifestyle Code & Subsidy Guidance */}
            <div className="lg:col-span-7 rounded-xl border border-[#3A342B] bg-[#25221D] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#3A342B]">
                  <div>
                    <p className="text-xs font-semibold text-amber-300">
                      {isEn ? 'Assessment Complete · Your Lifestyle Code' : '問診完成 · 您的專屬生活型態代碼'}
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-3">
                      <span className="text-2xl sm:text-3xl font-bold font-mono-num text-white">
                        {profile.code}
                      </span>
                      <span className="text-lg font-semibold text-[#5EEAD4]">{profile.label}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleReadSummary}
                      className="btn-float inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-white bg-[#1C1A17] border border-[#3A342B] hover:border-[#2DD4BF] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-4 h-4 text-[#5EEAD4]" />
                      {isEn ? 'Read Result' : '語音說明結果'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-float inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 bg-[#1C1A17] border border-[#3A342B] hover:text-white rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {isEn ? 'Retake' : '重新填寫'}
                    </button>
                  </div>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <p className="text-sm font-semibold text-amber-200">
                      {isEn ? 'Advisor Focus' : '顧問評估重點'}
                    </p>
                    <p className={`mt-1 text-slate-200 leading-relaxed ${seniorMode ? 'text-lg' : 'text-sm sm:text-base'}`}>
                      {profile.summary}
                    </p>
                    <p className="mt-2 text-sm text-[#5EEAD4] font-medium">
                      {isEn
                        ? `Recommended Demo: ${experiencePackages[profile.recommendedPackage].title} (${profile.advisorFocus})`
                        : `門市優先示範：${experiencePackages[profile.recommendedPackage].title}（${profile.advisorFocus}）`}
                    </p>
                  </div>

                  {/* Government Subsidy & Long-Term Care Guidance */}
                  <div className="p-4 sm:p-5 rounded-lg bg-[#1C1A17] border border-[#3A342B]">
                    <p className="text-sm font-bold text-white mb-2">
                      {isEn
                        ? 'Energy Subsidies, Tax Refunds & Elder Care Resources'
                        : '節能家電補助、貨物稅退稅與高齡照護資源資訊'}
                    </p>
                    <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                      {profile.subsidyGuidance.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 pt-3 border-t border-[#3A342B] text-xs text-slate-400 leading-relaxed">
                      {isEn
                        ? 'Note: Eligibility follows official regulations. Includes Day-7 & Day-30 care follow-ups plus free appliance recycling with no purchase required.'
                        : '說明：實際資格依主管機關規定辦理；安裝後第 7 天及第 30 天提供使用關懷，並可預約免消費舊家電回收服務。'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#3A342B] flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-slate-300">
                  {isEn ? 'Want to customize devices and generate a quote?' : '想直接模擬設備配置與報價明細？'}
                </span>
                <button
                  type="button"
                  onClick={() => onApplyToPlanner(quiz, profile.recommendedPackage)}
                  className="btn-float inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEn ? 'Open in SmartPlanner' : '帶入 SmartPlanner 互動體驗區'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Store Advisor Reservation Form */}
            <div className="lg:col-span-5 rounded-xl border border-[#3A342B] bg-[#25221D] p-6 sm:p-8 flex flex-col justify-between">
              {!bookingResult ? (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {isEn ? 'Book Digital City Store Advisor' : '預約 Digital City 門市顧問體驗'}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1">
                      {isEn
                        ? 'Generates an instant reservation code synced with our smart queue & AI conversation summary.'
                        : '預約後立即產生專屬代碼，門市將透過智慧排隊分流與 AI 對話摘要預先為您備妥體驗。'}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="booking-name" className="block text-sm font-medium text-slate-200 mb-1">
                      {isEn ? 'Contact Name' : '聯絡稱呼'}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      placeholder={isEn ? 'e.g. Mr. Wang / Ms. Chen' : '例：王先生 / 陳小姐'}
                      className="w-full px-3.5 py-2.5 text-base bg-[#171512] text-white placeholder:text-slate-500 border border-[#3A342B] rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-phone" className="block text-sm font-medium text-slate-200 mb-1">
                      {isEn ? 'Phone Number' : '聯絡電話'}
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder={isEn ? 'e.g. 0912345678' : '例：0912345678'}
                      className="w-full px-3.5 py-2.5 text-base bg-[#171512] text-white placeholder:text-slate-500 border border-[#3A342B] rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="booking-store" className="block text-sm font-medium text-slate-200 mb-1">
                      {isEn ? 'Store Location' : '體驗門市'}
                    </label>
                    <select
                      id="booking-store"
                      value={bookingStoreIdx}
                      onChange={(e) => setBookingStoreIdx(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-base bg-[#171512] text-white border border-[#3A342B] rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                    >
                      {storeLocations.map((st, idx) => (
                        <option key={st} value={idx}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-slot" className="block text-sm font-medium text-slate-200 mb-1">
                      {isEn ? 'Preferred Time Slot' : '期望時段'}
                    </label>
                    <select
                      id="booking-slot"
                      value={bookingSlotIdx}
                      onChange={(e) => setBookingSlotIdx(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-base bg-[#171512] text-white border border-[#3A342B] rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                    >
                      {slotOptions.map((sl, idx) => (
                        <option key={sl} value={idx}>
                          {sl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={familyProxy}
                      onChange={(e) => setFamilyProxy(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#2DD4BF]"
                    />
                    <span className="text-sm text-slate-300">
                      {isEn
                        ? 'Booked on behalf of a senior family member (prepare large-font printouts)'
                        : '由家屬代為預約（門市顧問將同步準備大字體書面簡介與輔助申請說明）'}
                    </span>
                  </label>

                  {bookingError && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-red-200 bg-red-950/70 border border-red-700/70 rounded-lg px-3 py-2"
                    >
                      {bookingError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-float w-full px-5 py-3 text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                  >
                    {isEn ? 'Confirm Booking & Generate Code' : '確認預約門市顧問並生成預約代碼'}
                  </button>
                </form>
              ) : (
                <div className="flex flex-col justify-between h-full space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#5EEAD4] font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      {isEn ? 'Store Advisor Booking Confirmed' : '已完成門市體驗預約'}
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      {isEn ? 'Booking Code: ' : '您的預約代碼：'}
                      <span className="font-mono-num text-amber-300">{bookingResult.code}</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {isEn
                        ? `Your lifestyle code (${profile.code}) and assessment summary have been shared with your advisor.`
                        : `已將您的生活型態代碼（${profile.code}）與初步補助分析同步推播給門市顧問，現場免重複口頭說明。`}
                    </p>

                    <dl className="mt-5 divide-y divide-[#3A342B] border-t border-b border-[#3A342B] text-sm">
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-400">{isEn ? 'Guest' : '預約人'}</dt>
                        <dd className="font-medium text-white">
                          {bookingResult.name}
                          {bookingResult.familyProxy
                            ? isEn
                              ? ' (Family Proxy)'
                              : '（家屬代約）'
                            : ''}
                        </dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-400">{isEn ? 'Advisor' : '專屬門市顧問'}</dt>
                        <dd className="font-medium text-white text-right">{bookingResult.advisor}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-400">{isEn ? 'Store' : '體驗門市'}</dt>
                        <dd className="font-medium text-white text-right">{bookingResult.store}</dd>
                      </div>
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="text-slate-400">{isEn ? 'Time Slot' : '預約時段'}</dt>
                        <dd className="font-medium text-white">{bookingResult.slot}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookingResult(null)}
                    className="btn-float w-full px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#1C1A17] border border-[#3A342B] hover:border-amber-400/60 rounded-lg cursor-pointer"
                  >
                    {isEn ? 'Edit Booking Details' : '修改預約資訊'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
