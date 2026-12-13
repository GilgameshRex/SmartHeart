import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { speakTraditionalChinese, stopSpeaking } from '../utils/speech';
import FontSizeSlider from './FontSizeSlider';

interface HeroSectionProps {
  fontSize: number;
  onChangeFontSize: (next: number) => void;
  onStartQuiz: () => void;
}

type LabSceneKey = 'elder' | 'eco' | 'ent';

const LAB_SCENES: Record<
  LabSceneKey,
  {
    label: string;
    title: string;
    description: string;
    voiceLine: string;
    activeZones: { id: string; name: string; status: string; x: number; y: number }[];
  }
> = {
  elder: {
    label: '銀髮起夜守護',
    title: '不需學手機，起床微光自動引導',
    description: '感應長輩凌晨下床後自動開啟 20% 柔光走廊燈，浴室久留未動即時推播家人手機，並支援一句話語音緊急通話。',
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
    description: '全家出門自動關閉客廳冷氣與電視待機電源，梅雨季濕度超過 65% 自動啟動除濕，能源看板即時顯示本日度數。',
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
    description: '透過 Matter 跨品牌協定串聯 65 吋電視、全景聲霸與背牆調光燈條，語音指令一出口即同步進入觀影氛圍。',
    voiceLine: '劇院模式已開啟，客廳燈光調暗並切換環繞音效。',
    activeZones: [
      { id: 'tv', name: '65 吋連網電視', status: '劇院訊源', x: 56, y: 24 },
      { id: 'sound', name: '全景聲霸', status: '劇院音效', x: 56, y: 46 },
      { id: 'light', name: '沙發情境燈條', status: '暖橘 10%', x: 22, y: 52 },
      { id: 'hub', name: '語音中控音箱', status: '語音待命中', x: 76, y: 66 },
    ],
  },
};

export default function HeroSection({ fontSize, onChangeFontSize, onStartQuiz }: HeroSectionProps) {
  const [activeScene, setActiveScene] = useState<LabSceneKey>('elder');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scene = LAB_SCENES[activeScene];

  const handleVoiceDemo = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const ok = speakTraditionalChinese(scene.voiceLine);
    if (ok) {
      setIsSpeaking(true);
      window.setTimeout(() => setIsSpeaking(false), 3800);
    }
  };

  return (
    <section id="top" className="border-b border-slate-200/80 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 lg:pt-8 lg:pb-16">
        {/* Reading & Accessibility Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="font-medium text-[#0F2936]">SmartHeart 智慧生活顧問平台</span>
            <span aria-hidden="true">·</span>
            <span>門市體驗 · 到府場勘 · 全屋連網 · Home++ 維護</span>
          </div>

          <FontSizeSlider fontSize={fontSize} onChangeFontSize={onChangeFontSize} />
        </div>

        {/* Hero 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0D7377] mb-3">
                揪感心的智慧居家顧問服務
              </p>
              <h1 className="font-bold tracking-tight text-[#0F2936] text-balance leading-[1.2] text-3xl sm:text-[2.75rem]">
                買對、裝好、有人教，讓全家安心住進智慧生活
              </h1>
              <p className="mt-5 text-slate-600 leading-relaxed max-w-xl text-base sm:text-lg">
                我們把複雜的跨品牌規格轉化為淺白生活情境：先線上 3 分鐘問診，再到門市實機體驗與專人到府量測，最後由工程師一站式連網並附上大字體語音指令卡，長輩也能輕鬆用。
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="btn-float inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-[#0D7377] hover:bg-[#0A5A5E] rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7377]"
              >
                開始 3 分鐘生活情境測驗
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#pricing"
                className="btn-float inline-flex items-center justify-center px-4 py-3.5 text-base font-medium text-[#145374] hover:text-[#0D7377] underline underline-offset-4 rounded-lg whitespace-nowrap shrink-0"
              >
                試算服務費與 Home++ 訂閱
              </a>
            </div>
          </div>

          {/* Interactive Smart Living Lab Blueprint Preview */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 rounded-xl border border-slate-200 bg-[#F6F9FA] p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-base font-semibold text-[#0F2936]">
                    Smart Living Lab 情境預覽
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    點擊切換居家情境，體驗跨裝置聯動效果
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
                  {(Object.keys(LAB_SCENES) as LabSceneKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveScene(key)}
                      className={`btn-float px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                        activeScene === key
                          ? 'bg-[#0F2936] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {LAB_SCENES[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Crisp Architectural Floorplan SVG */}
              <div className="relative rounded-lg bg-white border border-slate-200/80 p-4 my-1">
                <svg
                  viewBox="0 0 400 210"
                  role="img"
                  aria-label={`${scene.label} 居家設備配置圖`}
                  className="w-full h-auto"
                >
                  {/* Outer Walls */}
                  <rect
                    x="14"
                    y="14"
                    width="372"
                    height="182"
                    rx="6"
                    fill="#F8FAFB"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  {/* Interior Partitions */}
                  <line x1="165" y1="14" x2="165" y2="115" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line x1="14" y1="115" x2="120" y2="115" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line x1="255" y1="115" x2="386" y2="115" stroke="#CBD5E1" strokeWidth="1.5" />

                  {/* Room Labels */}
                  <text x="26" y="34" fontSize="11" fill="#64748B" fontWeight="600">
                    主臥／長輩房
                  </text>
                  <text x="180" y="34" fontSize="11" fill="#64748B" fontWeight="600">
                    客廳公共區
                  </text>
                  <text x="26" y="136" fontSize="11" fill="#64748B" fontWeight="600">
                    玄關大門
                  </text>
                  <text x="268" y="136" fontSize="11" fill="#64748B" fontWeight="600">
                    衛浴／書房區
                  </text>

                  {/* Connection Lines from Hub */}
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
                        stroke="#0D7377"
                        strokeOpacity="0.3"
                        strokeDasharray="4 3"
                        strokeWidth="1.5"
                      />
                    );
                  })}

                  {/* Central Matter Hub */}
                  <circle cx="215" cy="105" r="14" fill="#0F2936" />
                  <text x="215" y="109" textAnchor="middle" fontSize="8.5" fill="#FFFFFF" fontWeight="600">
                    Matter
                  </text>

                  {/* Active Device Nodes */}
                  {scene.activeZones.map((zone) => {
                    const cx = zone.x * 3.8 + 10;
                    const cy = zone.y * 1.9 + 10;
                    return (
                      <g key={zone.id}>
                        <circle cx={cx} cy={cy} r="7" fill="#0D7377" />
                        <circle cx={cx} cy={cy} r="11" fill="none" stroke="#0D7377" strokeOpacity="0.35" strokeWidth="1.5" />
                        <rect
                          x={cx - 46}
                          y={cy + 13}
                          width="92"
                          height="24"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#CBD5E1"
                          strokeWidth="1"
                        />
                        <text x={cx} y={cy + 27} textAnchor="middle" fontSize="8.5" fill="#0F2936" fontWeight="600">
                          {zone.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F2936]">{scene.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{scene.description}</p>
                </div>
                <button
                  type="button"
                  onClick={handleVoiceDemo}
                  className="btn-float inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0D7377] bg-white border border-[#0D7377]/30 hover:bg-[#0D7377]/5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  {isSpeaking ? '停止語音示範' : '試聽語音提示'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Snapshot Strip below Hero */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">線上與門市諮詢</p>
            <p className="mt-1 text-xl font-bold text-[#0F2936] tabular-nums">NT$ 0 免費問診</p>
            <p className="mt-1 text-xs text-slate-600">3 分鐘產出生活型態代碼與補助指引</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">到府場勘與全屋評估</p>
            <p className="mt-1 text-xl font-bold text-[#0F2936] tabular-nums">NT$ 800（滿額折抵）</p>
            <p className="mt-1 text-xs text-slate-600">方案或設定滿 $2,500 全額折抵 $800</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">智慧全屋連網設定包</p>
            <p className="mt-1 text-xl font-bold text-[#0F2936] tabular-nums">NT$ 1,200 – 3,600</p>
            <p className="mt-1 text-xs text-slate-600">含 5 台裝置，跨品牌 Matter 整合封頂計價</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Home++ 智慧維護訂閱</p>
            <p className="mt-1 text-xl font-bold text-[#0F2936] tabular-nums">NT$ 99 / 月起</p>
            <p className="mt-1 text-xs text-slate-600">遠端支援、點數折抵月費與年度到府健檢</p>
          </div>
        </div>
      </div>
    </section>
  );
}
