import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { AppLang, useLanguage } from '../contexts/LanguageContext';
import { getPageItems, PageId } from '../data/smartHeartData';
import { speakText, stopSpeaking } from '../utils/speech';
import FontSizeSlider from './FontSizeSlider';
import LanguageSwitcher from './LanguageSwitcher';

interface HeroSectionProps {
  fontSize: number;
  onChangeFontSize: (next: number) => void;
  onNavigate: (page: PageId) => void;
}

type LabSceneKey = 'elder' | 'eco' | 'ent';

interface LabScene {
  label: string;
  title: string;
  description: string;
  voiceLine: string;
  activeZones: { id: string; name: string; status: string; x: number; y: number }[];
}

const LAB_SCENES_BY_LANG: Record<AppLang, Record<LabSceneKey, LabScene>> = {
  zh: {
    elder: {
      label: '銀髮起夜守護',
      title: '不需學手機，起床微光自動引導',
      description:
        '感應長輩凌晨下床後自動開啟 20% 柔光走廊燈，浴室久留未動即時推播家人手機，並支援一句話語音緊急通話。',
      voiceLine: '早安，現在室溫 25 度，客廳微光已為您亮起。',
      activeZones: [
        { id: 'bedroom', name: '主臥毫米波感應', status: '起夜偵測中', x: 18, y: 24 },
        { id: 'hall', name: '走廊微光夜燈', status: '柔光 20%', x: 48, y: 46 },
        { id: 'door', name: '玄關智慧門鎖', status: '已自動上鎖', x: 18, y: 74 },
        { id: 'bedside', name: '床頭緊急按鈕', status: '待命連線', x: 74, y: 70 },
      ],
    },
    eco: {
      label: '離家自動節能',
      title: '抓出待機吃電怪獸，濕度高自動除濕',
      description:
        '全家出門自動關閉客廳冷氣與電視待機電源，梅雨季濕度超過 65% 自動啟動除濕，能源看板即時顯示本日度數。',
      voiceLine: '已啟動離家節能模式，客廳冷氣與待機插座已關閉。',
      activeZones: [
        { id: 'ac', name: '客廳變頻冷氣', status: '節能待機', x: 64, y: 24 },
        { id: 'dehum', name: '智慧除濕模組', status: '維持 55% RH', x: 24, y: 36 },
        { id: 'plug', name: '電視櫃智慧插座', status: '切斷待機電', x: 74, y: 60 },
        { id: 'panel', name: '玄關能源看板', status: '今日 6.4 度', x: 22, y: 74 },
      ],
    },
    ent: {
      label: '劇院聲光連動',
      title: '收起五支遙控器，一句話切換家庭劇院',
      description:
        '透過 Matter 跨品牌協定串聯 65 吋電視、全景聲霸與背牆調光燈條，語音指令一出口即同步進入觀影氛圍。',
      voiceLine: '劇院模式已開啟，客廳燈光調暗並切換環繞音效。',
      activeZones: [
        { id: 'tv', name: '65 吋連網電視', status: '劇院訊源', x: 56, y: 24 },
        { id: 'sound', name: '全景聲霸', status: '劇院音效', x: 56, y: 46 },
        { id: 'light', name: '沙發情境燈條', status: '暖橘 10%', x: 22, y: 52 },
        { id: 'hub', name: '語音中控音箱', status: '語音待命中', x: 76, y: 66 },
      ],
    },
  },
  en: {
    elder: {
      label: 'Night Safety',
      title: 'Hands-Free Night Lighting Without App Learning',
      description:
        'Detects midnight footsteps and gently illuminates hallway path lights at 20%, checks extended bathroom stays, and enables one-phrase voice alerts.',
      voiceLine: 'Good morning. Room temperature is 25 degrees, and gentle living room lighting is on.',
      activeZones: [
        { id: 'bedroom', name: 'Bedside Sensor', status: 'Monitoring', x: 18, y: 24 },
        { id: 'hall', name: 'Hallway Night Light', status: 'Soft 20%', x: 48, y: 46 },
        { id: 'door', name: 'Smart Entry Lock', status: 'Auto-Locked', x: 18, y: 74 },
        { id: 'bedside', name: 'SOS Call Button', status: 'Ready', x: 74, y: 70 },
      ],
    },
    eco: {
      label: 'Away Eco',
      title: 'Cut Standby Waste & Auto-Manage Humidity',
      description:
        'Turns off living room AC and phantom TV standby outlets on departure, starts dehumidifying above 65% RH, and tracks kWh on your home dashboard.',
      voiceLine: 'Away Eco mode enabled. Living room AC and standby outlets are now off.',
      activeZones: [
        { id: 'ac', name: 'Inverter AC', status: 'Eco Standby', x: 64, y: 24 },
        { id: 'dehum', name: 'Smart Dehumidifier', status: 'Target 55% RH', x: 24, y: 36 },
        { id: 'plug', name: 'Smart Outlets', status: 'Standby Cut', x: 74, y: 60 },
        { id: 'panel', name: 'Energy Panel', status: '6.4 kWh Today', x: 22, y: 74 },
      ],
    },
    ent: {
      label: 'Home Cinema',
      title: 'Put Away Five Remotes With One Voice Scene',
      description:
        'Links 65-inch 4K TV, surround soundbar, and tunable backlight strips over Matter—switching audio and mood lighting with a single command.',
      voiceLine: 'Cinema mode activated. Living room lights dimmed and surround sound enabled.',
      activeZones: [
        { id: 'tv', name: '65" Smart TV', status: 'Cinema Input', x: 56, y: 24 },
        { id: 'sound', name: 'Soundbar', status: 'Surround Mode', x: 56, y: 46 },
        { id: 'light', name: 'Mood Light Strip', status: 'Warm 10%', x: 22, y: 52 },
        { id: 'hub', name: 'Voice Hub', status: 'Listening', x: 76, y: 66 },
      ],
    },
  },
};

export default function HeroSection({ fontSize, onChangeFontSize, onNavigate }: HeroSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [activeScene, setActiveScene] = useState<LabSceneKey>('elder');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scenes = LAB_SCENES_BY_LANG[lang];
  const scene = scenes[activeScene];
  const quickPages = getPageItems(lang).filter((p) => p.id !== 'home' && p.id !== 'member');

  const handleVoiceDemo = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const ok = speakText(scene.voiceLine, lang);
    if (ok) {
      setIsSpeaking(true);
      window.setTimeout(() => setIsSpeaking(false), 4000);
    }
  };

  return (
    <section id="top" className="border-b border-slate-800 bg-[#111B24] text-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 lg:pt-8 lg:pb-16">
        {/* Reading, Language & Accessibility Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-800">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
            <span className="font-semibold text-white">
              {isEn
                ? 'ELife · SmartPlanner Advisory Platform'
                : '全國電子 · SmartPlanner 智慧生活顧問平台'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isEn ? 'Simpler Tech, Warmer Service' : '讓科技更簡單，讓服務更有溫度'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher />
            <FontSizeSlider fontSize={fontSize} onChangeFontSize={onChangeFontSize} />
          </div>
        </div>

        {/* Hero 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#5EEAD4] mb-3">
                {isEn
                  ? 'Smart Tech · Human Warmth · Everyday Peace of Mind'
                  : '科技有智慧 · 服務有溫度 · 生活更揪感心'}
              </p>
              <h1 className="font-bold tracking-tight text-white text-balance leading-[1.2] text-3xl sm:text-[2.75rem]">
                {isEn
                  ? 'Make Smart Living Simple With Caring In-Store & Home Advisors'
                  : '讓科技更簡單，把專業顧問與溫暖服務帶進每個家'}
              </h1>
              <p className="mt-5 text-slate-300 leading-relaxed max-w-xl text-base sm:text-lg">
                {isEn
                  ? 'Designed for seniors 65+ and modern families: complete a 3-minute online assessment, experience Digital City AI robots and zone dashboards, then enjoy on-site surveys, 15-device whole-home pairing, Home++ smart lighting, and AV rentals.'
                  : '以 65 歲以上銀髮族與重視生活品質的家庭為核心：先完成約 3 分鐘線上問診，再到 Digital City 門市透過 AI 機器人、智慧型儀表板與真人顧問體驗，搭配到府量測、15 台內全屋連網、Home++ 智慧照明整合及活動電器租賃服務。'}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="btn-float inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EEAD4]"
              >
                {isEn ? 'Start 3-Min Lifestyle Quiz' : '開始 3 分鐘生活情境測驗'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="btn-float inline-flex items-center justify-center px-4 py-3.5 text-base font-medium text-[#5EEAD4] hover:text-teal-200 underline underline-offset-4 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isEn ? 'Estimate Setup, Lighting & Rentals' : '試算連網設定、照明與電器租賃'}
              </button>
            </div>
          </div>

          {/* Interactive Smart Living Lab Blueprint Preview */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 rounded-xl border border-slate-700/80 bg-[#182632] p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    {isEn ? 'Smart Living Lab Preview' : 'Smart Living Lab 情境預覽'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isEn
                      ? 'Switch presets to preview cross-device automation'
                      : '點擊切換居家情境，體驗跨裝置聯動效果'}
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#0F1922] border border-slate-700 rounded-lg">
                  {(Object.keys(scenes) as LabSceneKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveScene(key)}
                      className={`btn-float px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                        activeScene === key
                          ? 'bg-[#0F766E] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {scenes[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Crisp Dark-Blueprint Architectural Floorplan SVG */}
              <div className="relative rounded-lg bg-[#0F1922] border border-slate-700/80 p-4 my-1">
                <svg
                  viewBox="0 0 400 210"
                  role="img"
                  aria-label={isEn ? `${scene.label} smart home floorplan` : `${scene.label} 居家設備配置圖`}
                  className="w-full h-auto"
                >
                  <rect
                    x="14"
                    y="14"
                    width="372"
                    height="182"
                    rx="6"
                    fill="#14202B"
                    stroke="#334155"
                    strokeWidth="2"
                  />
                  <line x1="165" y1="14" x2="165" y2="115" stroke="#334155" strokeWidth="1.5" />
                  <line x1="14" y1="115" x2="120" y2="115" stroke="#334155" strokeWidth="1.5" />
                  <line x1="255" y1="115" x2="386" y2="115" stroke="#334155" strokeWidth="1.5" />

                  <text x="26" y="34" fontSize="11" fill="#94A3B8" fontWeight="600">
                    {isEn ? 'Master / Senior Room' : '主臥／長輩房'}
                  </text>
                  <text x="180" y="34" fontSize="11" fill="#94A3B8" fontWeight="600">
                    {isEn ? 'Living Room' : '客廳公共區'}
                  </text>
                  <text x="26" y="136" fontSize="11" fill="#94A3B8" fontWeight="600">
                    {isEn ? 'Entryway' : '玄關大門'}
                  </text>
                  <text x="268" y="136" fontSize="11" fill="#94A3B8" fontWeight="600">
                    {isEn ? 'Bath / Study' : '衛浴／書房區'}
                  </text>

                  {scene.activeZones.map((zone) => {
                    const cx = zone.x * 3.8 + 10;
                    const cy = zone.y * 1.9 + 10;
                    return (
                      <line
                        key={`line-${zone.id}`}
                        x1="215"
                        y1="105"
                        x2={cx}
                        y2={cy}
                        stroke="#2DD4BF"
                        strokeOpacity="0.45"
                        strokeDasharray="4 3"
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  <circle cx="215" cy="105" r="14" fill="#0F766E" stroke="#5EEAD4" strokeWidth="1.5" />
                  <text x="215" y="109" textAnchor="middle" fontSize="8.5" fill="#FFFFFF" fontWeight="600">
                    Matter
                  </text>

                  {scene.activeZones.map((zone) => {
                    const cx = zone.x * 3.8 + 10;
                    const cy = zone.y * 1.9 + 10;
                    return (
                      <g key={zone.id}>
                        <circle cx={cx} cy={cy} r="7" fill="#2DD4BF" />
                        <circle
                          cx={cx}
                          cy={cy}
                          r="11"
                          fill="none"
                          stroke="#2DD4BF"
                          strokeOpacity="0.4"
                          strokeWidth="1.5"
                        />
                        <rect
                          x={cx - 48}
                          y={cy + 13}
                          width="96"
                          height="24"
                          rx="4"
                          fill="#1E293B"
                          stroke="#475569"
                          strokeWidth="1"
                        />
                        <text x={cx} y={cy + 27} textAnchor="middle" fontSize="8.5" fill="#F8FAFC" fontWeight="600">
                          {zone.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{scene.title}</p>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{scene.description}</p>
                </div>
                <button
                  type="button"
                  onClick={handleVoiceDemo}
                  className="btn-float inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#5EEAD4] bg-[#0F1922] border border-[#2DD4BF]/40 hover:bg-[#132933] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  {isSpeaking
                    ? isEn
                      ? 'Stop Audio'
                      : '停止語音示範'
                    : isEn
                    ? 'Play Voice'
                    : '試聽語音提示'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Snapshot Strip */}
        <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-400">
              {isEn ? 'Online & In-Store Consultation' : '線上與門市初步諮詢'}
            </p>
            <p className="mt-1 text-xl font-bold text-white tabular-nums">
              {isEn ? 'NT$ 0 Free Triage' : 'NT$ 0 免費問診'}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {isEn
                ? '5 self-service touchpoints in Digital City stores'
                : 'Digital City 門市 5 個自助接觸點分流體驗'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">
              {isEn ? 'On-Site Home Survey' : '到府精準診斷評估'}
            </p>
            <p className="mt-1 text-xl font-bold text-white tabular-nums">
              {isEn ? 'NT$ 800 (Waived)' : 'NT$ 800（滿額折抵）'}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {isEn
                ? '100% waived with qualifying order ≥ NT$ 2,500'
                : '符合條件商品或設定滿 $2,500 全額折抵'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">
              {isEn ? 'Smart Device Pairing' : '智慧家電連網設定'}
            </p>
            <p className="mt-1 text-xl font-bold text-white tabular-nums">NT$ 1,200 – 3,200</p>
            <p className="mt-1 text-xs text-slate-300">
              {isEn
                ? 'Includes 5 devices, capped at 15 devices/visit'
                : '含 5 台設備，單次標準上限 15 台封頂計價'}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">
              {isEn ? 'Integrated Services' : '多元加值商業服務'}
            </p>
            <p className="mt-1 text-xl font-bold text-white tabular-nums">
              {isEn ? 'Lighting · Rentals' : '智慧照明 · 電器租賃'}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {isEn
                ? 'Home++ lighting, AV rentals & free recycling'
                : 'Home++ 照明整合、影音租賃與免消費回收'}
            </p>
          </div>
        </div>

        {/* Dedicated Pages Quick Entry Grid */}
        <div className="mt-10 pt-8 border-t border-slate-800">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 className="text-base font-bold text-white">
              {isEn ? 'Explore Dedicated Pages' : '探索各功能專頁'}
            </h2>
            <p className="text-xs text-slate-400">
              {isEn
                ? 'Or switch anytime via the Menu above'
                : '亦可隨時透過上方「選單」切換頁面'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {quickPages.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="btn-float text-left p-4 rounded-xl bg-[#182632] border border-slate-700/80 hover:border-[#2DD4BF]/70 flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div>
                  <span className="text-xs font-mono-num font-semibold text-[#5EEAD4]">
                    {isEn ? `Page 0${idx + 1}` : `專頁 0${idx + 1}`}
                  </span>
                  <p className="mt-1 text-base font-bold text-white">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{item.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5EEAD4]">
                  {isEn ? 'Open Page' : '進入頁面'} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
