export type PageId = 'home' | 'journey' | 'quiz' | 'planner' | 'pricing' | 'catalog';

export const PAGE_ITEMS: {
  id: PageId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'home',
    label: '首頁',
    shortLabel: '首頁',
    description: '品牌核心精神與情境預覽',
  },
  {
    id: 'journey',
    label: '五步旅程',
    shortLabel: '五步旅程',
    description: 'OMO 顧問旅程與三級分流',
  },
  {
    id: 'quiz',
    label: '生活測驗',
    shortLabel: '生活測驗',
    description: '3 分鐘問診與門市預約',
  },
  {
    id: 'planner',
    label: '互動體驗',
    shortLabel: '互動體驗',
    description: '四步驟配置與一鍵報價單',
  },
  {
    id: 'pricing',
    label: '計費試算',
    shortLabel: '計費試算',
    description: '連網費、智慧照明與電器租賃',
  },
  {
    id: 'catalog',
    label: '品牌商品',
    shortLabel: '品牌商品',
    description: '全國電子合作品牌與價格篩選',
  },
];

export type PackageKey = 'elder' | 'eco' | 'ent';

export interface OmoStep {
  id: string;
  stepNumber: string;
  title: string;
  shortTitle: string;
  summary: string;
  customerAction: string;
  frontlineSupport: string;
  backendSystem: string;
  deliverable: string;
  timingNote: string;
}

export interface QuizState {
  homeType: string;
  household: string;
  techComfort: string;
  budget: string;
  scenarios: PackageKey[];
}

export interface LifestyleProfile {
  code: string;
  label: string;
  recommendedPackage: PackageKey;
  summary: string;
  subsidyGuidance: string[];
  advisorFocus: string;
}

export interface SmartDevice {
  id: string;
  name: string;
  room: string;
  unitPrice: number;
  defaultQty: number;
  maxQty: number;
  role: string;
  voicePrompt: string;
  coords: { x: number; y: number };
}

export interface ScenarioScript {
  id: string;
  name: string;
  trigger: string;
  actions: string[];
  activeRoomIds: string[];
  voiceExample: string;
}

export interface ExperiencePackage {
  key: PackageKey;
  title: string;
  subtitle: string;
  targetAudience: string;
  baseSummary: string;
  devices: SmartDevice[];
  scripts: ScenarioScript[];
  voiceCardCommands: { phrase: string; effect: string }[];
}

export interface LightingCategory {
  id: 'elder_lighting' | 'whole_home_lighting' | 'scene_lighting';
  title: string;
  subtitle: string;
  target: string;
  highlights: string[];
  estimatedRange: string;
  workflowNote: string;
}

export interface RentalEquipmentItem {
  id: string;
  name: string;
  spec: string;
  singleDayRate: number;
  monthlyRate: number;
  deposit: number;
}

export const OMO_STEPS: OmoStep[] = [
  {
    id: 'online-triage',
    stepNumber: '01',
    title: '線上精準問診',
    shortTitle: '線上問診',
    summary: '官網與 App 提供約 3 分鐘居家生活情境測驗，依家庭成員、需求與預算提供初步建議並預約門市顧問；不熟悉數位工具者亦可透過門市或電話取得協助。',
    customerAction: '填寫房型、成員與生活情境偏好並預約門市時段；長輩亦可由電話或親友協助預約。',
    frontlineSupport: '後台自動記錄需求並推播門市顧問姓名與預約時間，減少現場重複詢問。',
    backendSystem: 'SmartPlanner 系統建立需求標籤、生成預約代碼，並結合知識庫標記初步補助參考方向。',
    deliverable: '生活型態代碼 + 門市顧問預約',
    timingNote: '線上約 3 分鐘完成',
  },
  {
    id: 'store-lab',
    stepNumber: '02',
    title: '門市情境體驗',
    shortTitle: '門市體驗',
    summary: '於 Digital City 門市透過實體商品展示、可移動式 AI 機器人、分區智慧型儀表板與真人顧問，協助理解商品功能、價格及生活情境。',
    customerAction: '與 AI 機器人互動導覽，並在電視、冰箱、洗衣機、冷氣四區智慧型儀表板體驗大字體語音與影片介紹。',
    frontlineSupport: '系統啟動三級智慧服務分流：標準問題由 AI 設備處理，個人化需求轉介真人顧問並附 AI 對話摘要。',
    backendSystem: '單一多語言 AI 模型結合企業專屬知識庫（RAG）提供即時商品比較，並透過智慧排隊分流安排顧問。',
    deliverable: 'AI 需求摘要 + 初步方案與價格試算',
    timingNote: '5 個自助接觸點分流',
  },
  {
    id: 'home-survey',
    stepNumber: '03',
    title: '到府精準量測',
    shortTitle: '到府量測',
    summary: '針對有全屋智慧化或照明規劃需求的顧客，安排專業人員確認居家空間、網路環境、電力配置及設備相容性，提供評估建議。',
    customerAction: '配合工程專員或照明合作設計師到府確認空間尺寸、插座電力與既有家電型號。',
    frontlineSupport: '區域共享工程專員實測網路覆蓋與線路條件，涉及複雜技術時可連線區域專家視訊支援。',
    backendSystem: '建立統一報價單、空間量測紀錄與交易追蹤；到府診斷費 $800 於購買或設定滿 $2,500 時全額折抵。',
    deliverable: '全屋量測與相容性評估報告',
    timingNote: '場勘 $800（滿額折抵）',
  },
  {
    id: 'one-stop-install',
    stepNumber: '04',
    title: '一站式連網安裝',
    shortTitle: '連網安裝',
    summary: '協助完成智慧家電連網、語音助理及情境自動化設定。跨品牌整合以支援 Matter 或其他相容技術的設備為限，並於服務前確認相容性。',
    customerAction: '驗收商品安裝與施工品質，並依循安裝後的大字體語音操作方式實際試用情境連動。',
    frontlineSupport: '基礎 5 台裝置 $1,200、每加 1 台 $200，單次標準服務上限 15 台（最高 $3,200），明碼收費無私下交易風險。',
    backendSystem: '寫入施工驗收與設備連網紀錄，同步完成自動化腳本（離家、睡眠、夜間照明）綁定。',
    deliverable: '全屋連網設定（上限 15 台）+ 驗收紀錄',
    timingNote: '上限 $3,200 封頂',
  },
  {
    id: 'aftercare-checkup',
    stepNumber: '05',
    title: '售後暖心教學與健檢',
    shortTitle: '售後與回收',
    summary: '提供大字體操作指南、語音指令說明及售後技術支援，並於安裝後第 7 天及第 30 天進行使用關懷，最後提供免消費的回收家電服務。',
    customerAction: '使用大字體指南與語音指令輕鬆操作，於第 7 天與第 30 天接受關懷追蹤，並可預約免費舊家電回收。',
    frontlineSupport: '提供遠端操作指導、維修協調與免強制購買新機的舊家電回收安排，強化長期信賴。',
    backendSystem: '排程第 7 天與第 30 天關懷提醒、收集常見問題人工審核後回饋知識庫持續優化。',
    deliverable: '大字體操作指南 + 第 7/30 天關懷 + 免費回收',
    timingNote: '免消費即可預約回收',
  },
  {
    id: 'smart-triage-system',
    stepNumber: '分流',
    title: '三級智慧服務分流與遠端支援',
    shortTitle: '三級服務分流',
    summary: '結合門市 AI 機器人、四大區智慧型儀表板與區域共享專家，建立「AI 自助 → 門市顧問 → 區域遠端專家」三級分流，避免人力過載。',
    customerAction: '先於自助設備取得基礎解說與排隊狀態，需深入規劃時無縫銜接專屬顧問，無需重複說明需求。',
    frontlineSupport: 'AI 對話摘要自動交接給真人顧問；高難度配線或跨平台問題由區域共享專家遠端視訊支援。',
    backendSystem: '整合 AI 對話摘要、智慧排隊分流、區域遠端支援與知識庫持續優化四大輔助機制。',
    deliverable: '零重複溝通的顧問服務體驗',
    timingNote: '四大輔助機制協作',
  },
];

export const FOUR_ASSIST_MECHANISMS = [
  {
    title: 'AI 對話摘要',
    detail: '轉介門市顧問時自動整理顧客需求、預算、疑問與已介紹商品，避免現場重複詢問。',
  },
  {
    title: '智慧排隊分流',
    detail: '即時顯示門市顧問忙碌狀態，協助顧客選擇現場等候或預約後續專屬時段。',
  },
  {
    title: '區域遠端支援',
    detail: '複雜技術與設備相容問題由區域技術專家透過視訊或語音協助，不必每店配置專家。',
  },
  {
    title: '知識庫持續優化',
    detail: '將系統未能回答的顧客問題經人工審核後納入企業知識庫（RAG），持續提升解答準確度。',
  },
];

export const QUIZ_OPTIONS = {
  homeTypes: [
    { id: 'studio', label: '套房 / 1 房 1 廳', desc: '約 10–18 坪，單層空間好掌握' },
    { id: 'two_room', label: '2 房 1 廳標準宅', desc: '約 18–28 坪，小家庭與長輩同住常見' },
    { id: 'three_room', label: '3 房 2 廳家庭宅', desc: '約 28–42 坪，需注意隔間 Wi-Fi 與照明分區' },
    { id: 'townhouse', label: '透天厝 / 大坪數', desc: '跨樓層動線與網路環境需提前到府場勘' },
  ],
  households: [
    { id: 'couple', label: '獨居或兩人世界', desc: '重視下班便利、節能省電與居家安全' },
    { id: 'with_elder', label: '家有 65 歲以上長輩', desc: '需要感應照明、大字體語音輔助與真人支援' },
    { id: 'pet_newlywed', label: '新婚家庭與毛孩', desc: '在意恆溫除濕、遠端狀態與用電管理' },
    { id: 'multigen', label: '三代同堂 / 社區活動需求', desc: '兼顧長輩安全照明、客廳娛樂或團康影音' },
  ],
  techComforts: [
    { id: 'beginner', label: '不熟悉科技，希望越簡單越好', desc: '偏好語音一句話、感應自動亮燈或真人協助' },
    { id: 'basic', label: '會用 LINE 與基本手機 App', desc: '能用手機查看進度、預約顧問與接收通知' },
    { id: 'advanced', label: '熟悉智慧家電與比價規劃', desc: '重視跨品牌 Matter 相容性與全屋情境整合' },
  ],
  budgets: [
    { id: 'entry', label: 'NT$ 15,000 以下', desc: '先從單區重點智慧家電或照明改善開始' },
    { id: 'standard', label: 'NT$ 15,000 – 45,000', desc: '客廳與重點房間跨裝置連動配置' },
    { id: 'full', label: 'NT$ 45,000 以上', desc: '全屋智慧照明、節能空調與娛樂一次整合' },
  ],
};

export const STORE_LOCATIONS = [
  'Digital City 試營運一號館（台北概念門市）',
  'Digital City 試營運二號館（新北旗艦門市）',
  'Digital City 試營運三號館（台中／高雄示範門市）',
  '電話專人回電協助問診與預約',
];

export const ADVISOR_NAMES: Record<PackageKey, string> = {
  elder: '陳淑芬 銀髮友善生活顧問',
  eco: '林志明 節能與照明規劃師',
  ent: '張凱翔 智慧影音與租賃顧問',
};

export function evaluateLifestyleProfile(quiz: QuizState): LifestyleProfile {
  const hasElder =
    quiz.household === 'with_elder' || quiz.household === 'multigen' || quiz.scenarios.includes('elder');
  const hasEco = quiz.scenarios.includes('eco');
  const hasEnt = quiz.scenarios.includes('ent');

  if (hasElder && (quiz.scenarios[0] === 'elder' || quiz.household === 'with_elder')) {
    return {
      code: 'SH-ELDER-01',
      label: '銀髮安心生活型',
      recommendedPackage: 'elder',
      summary:
        '以「簡單、安全、有人教」為核心，結合人體感應夜間安全照明、智慧門鎖與語音輔助，門市提供大字體智慧型儀表板解說與真人顧問陪伴，安裝後第 7 天與第 30 天主動關懷。',
      subsidyGuidance: [
        '節能家電補助：若同步汰換符合標準之節能家電，可依主管機關規定協助了解申請條件。',
        '貨物稅退稅：購買符合減徵規定之節能冷暖氣機、除濕機與電冰箱，可依規辦理退稅。',
        '高齡照護資源資訊：顧問可提供長照與銀髮居家安全輔具相關資訊參考，實際資格依主管機關規定辦理。',
      ],
      advisorFocus: '優先體驗銀髮安心照明、感應夜間微光與大字體操作指南。',
    };
  }

  if (quiz.household === 'pet_newlywed' && !hasEnt) {
    return {
      code: 'SH-PET-03',
      label: '節能舒居守護型',
      recommendedPackage: 'eco',
      summary:
        '針對日常不在家的上班族與毛孩家庭，整合變頻冷氣、除濕機與智慧插座能源管理，自動維持乾爽舒適並避免待機耗電，跨品牌設備支援 Matter 相容整合。',
      subsidyGuidance: [
        '節能家電補助：依主管機關當期公告，評估汰舊換新 1 級能效冷氣或冰箱補助方向。',
        '節能電器貨物稅減徵：新購符合規定之除濕機與冷暖氣機，可依相關辦法申請退稅。',
      ],
      advisorFocus: '重點示範冷氣與除濕機連動節能情境，並事先確認現有家電相容性。',
    };
  }

  if (hasEnt && !hasEco) {
    return {
      code: 'SH-ENT-04',
      label: '智慧娛樂饗宴型',
      recommendedPackage: 'ent',
      summary:
        '整合大尺寸電視、聲霸、情境照明與語音控制，一聲指令即可切換劇院與聚會氛圍；若有社區、校園或表演活動需求，也可直接搭配門市電器租賃方案。',
      subsidyGuidance: [
        '若同步規劃客廳節能空調或全屋智慧照明工程，門市將提供統一報價與施工驗收保障。',
        '跨品牌整合將以支援 Matter 或相容協定之設備為限，到府場勘時先行確認相容性。',
      ],
      advisorFocus: '安排於 Digital City 門市實測影音聯動、智慧調光與活動音響租賃試聽。',
    };
  }

  return {
    code: 'SH-ECO-02',
    label: '節能省電效率型',
    recommendedPackage: 'eco',
    summary:
      '透過冷氣、除濕機、智慧插座與能源管理面板串聯，在保持舒適體感的同時精準掌控家庭用電；搭配全屋智慧照明調光設計，兼顧環保與省荷包。',
    subsidyGuidance: [
      '節能家電補助與貨物稅退稅：協助確認 1、2 級能效冷氣與除濕機之申請流程與應備文件。',
      '全屋連網設定採 5 台內 $1,200、上限 15 台 $3,200 封頂計價，清楚好估算。',
    ],
    advisorFocus: '試算老舊家電汰換節電效益與智慧插座待機電源自動管理。',
  };
}

export const EXPERIENCE_PACKAGES: Record<PackageKey, ExperiencePackage> = {
  elder: {
    key: 'elder',
    title: '銀髮安心方案',
    subtitle: '感應照明 · 智慧門鎖 · 居家安全設備',
    targetAudience: '適合 65 歲以上長輩、三代同堂或重視夜間安全之家庭',
    baseSummary: '以感應照明、智慧門鎖及居家安全設備為核心，降低科技操作門檻，兼顧長輩獨立生活尊嚴與家人安心。',
    devices: [
      {
        id: 'elder-light',
        name: '人體感應夜間安全照明組',
        room: '走廊 / 床邊 / 浴廁',
        unitPrice: 2400,
        defaultQty: 2,
        maxQty: 5,
        role: '感應起夜自動柔光亮起，不刺眼且無需摸黑找開關',
        voicePrompt: '夜間移動自動開啟柔光安全照明',
        coords: { x: 24, y: 34 },
      },
      {
        id: 'elder-lock',
        name: '大字體防忘鎖智慧門鎖',
        room: '玄關大門',
        unitPrice: 12800,
        defaultQty: 1,
        maxQty: 2,
        role: '關門自動上鎖不擔心忘記帶鑰匙，支援大按鍵密碼與感應卡',
        voicePrompt: '大門已自動上鎖，安心出門',
        coords: { x: 18, y: 74 },
      },
      {
        id: 'elder-safety',
        name: '居家安全感測與緊急呼叫組',
        room: '主臥 / 客廳',
        unitPrice: 3200,
        defaultQty: 2,
        maxQty: 4,
        role: '整合溫濕異常提醒、門窗狀態與一按即時聯繫家人功能',
        voicePrompt: '「請幫我打電話給家人」',
        coords: { x: 66, y: 38 },
      },
      {
        id: 'elder-voice',
        name: '大字體語音中控輔助面板',
        room: '客廳 / 餐桌旁',
        unitPrice: 2900,
        defaultQty: 1,
        maxQty: 3,
        role: '大字體圖示與台語／國語語音互動，搭配實體操作指南卡片',
        voicePrompt: '「現在室內溫度幾度？」',
        coords: { x: 76, y: 68 },
      },
    ],
    scripts: [
      {
        id: 'elder-night',
        name: '夜間安全照明守護',
        trigger: '感測長輩夜間起夜移動',
        actions: ['床邊與走廊感應照明自動亮起 20% 柔光', '離開後延遲熄滅，避免半夜摸黑跌倒'],
        activeRoomIds: ['elder-light', 'elder-safety'],
        voiceExample: '「我要睡覺了」→ 關閉主燈並啟動夜間感應照明',
      },
      {
        id: 'elder-door',
        name: '出門安心上鎖檢查',
        trigger: '玄關智慧門鎖上鎖完成',
        actions: ['自動反鎖並確認室內安全感測器正常運作', '可設定推播安全返家與出門紀錄給子女'],
        activeRoomIds: ['elder-lock', 'elder-voice'],
        voiceExample: '「我要出門散步了」→ 確認門鎖反鎖與電器安全',
      },
      {
        id: 'elder-help',
        name: '一按呼叫與語音報時',
        trigger: '按下居家安全緊急鈕或語音呼叫',
        actions: ['室內立即亮起醒目提示並通知指定聯絡人', '大字體面板同步顯示聯絡狀態'],
        activeRoomIds: ['elder-safety', 'elder-voice'],
        voiceExample: '「幫我開客廳燈」→ 一句話控制室內照明免起身',
      },
    ],
    voiceCardCommands: [
      { phrase: '「早安，開客廳燈」', effect: '開啟客廳明亮照明並語音播報室溫' },
      { phrase: '「太暗了，亮一點」', effect: '自動提升感應照明與客廳亮度' },
      { phrase: '「我要睡覺了」', effect: '關閉客廳燈光並開啟床邊起夜感應照明' },
      { phrase: '「幫我檢查大門鎖了嗎」', effect: '語音立即回報玄關智慧門鎖上鎖狀態' },
    ],
  },
  eco: {
    key: 'eco',
    title: '節能省電方案',
    subtitle: '冷氣 · 除濕機 · 智慧插座 · 能源管理',
    targetAudience: '適合重視電費管理、小家庭與雙薪上班族',
    baseSummary: '串聯變頻冷氣、除濕機、智慧插座與能源管理設備，兼顧居家舒適與用電可視化管理。',
    devices: [
      {
        id: 'eco-ac',
        name: '智慧變頻冷暖空調聯網模組',
        room: '客廳 / 主臥',
        unitPrice: 2400,
        defaultQty: 2,
        maxQty: 4,
        role: '支援離家自動關機與返家前遠端預冷，設定舒眠省電曲線',
        voicePrompt: '「設定冷氣 26 度節能模式」',
        coords: { x: 58, y: 34 },
      },
      {
        id: 'eco-dehum',
        name: '智慧連動除濕機',
        room: '更衣室 / 客廳',
        unitPrice: 11900,
        defaultQty: 1,
        maxQty: 2,
        role: '濕度超過設定值自動運轉、滿水通知，維持乾爽不耗多餘電力',
        voicePrompt: '「濕度太高時自動開除濕」',
        coords: { x: 26, y: 42 },
      },
      {
        id: 'eco-plug',
        name: '電量計量型智慧插座',
        room: '電視櫃 / 書房 / 廚房',
        unitPrice: 690,
        defaultQty: 3,
        maxQty: 6,
        role: '即時監測待機耗電，睡覺與離家自動切斷不必要待命電源',
        voicePrompt: '「關閉客廳待機插座」',
        coords: { x: 76, y: 66 },
      },
      {
        id: 'eco-energy',
        name: '全屋能源管理看板面板',
        room: '玄關 / 餐桌旁',
        unitPrice: 2800,
        defaultQty: 1,
        maxQty: 2,
        role: '清楚顯示今日用電趨勢與各區家電耗能狀態',
        voicePrompt: '「今天用了多少電？」',
        coords: { x: 20, y: 74 },
      },
    ],
    scripts: [
      {
        id: 'eco-leave',
        name: '全屋離家節能模式',
        trigger: '外出離家模式啟動',
        actions: ['自動關閉冷氣與非必要照明', '智慧插座切斷電視與音響待機耗電（保留冰箱常開）'],
        activeRoomIds: ['eco-ac', 'eco-plug', 'eco-energy'],
        voiceExample: '「我出門了」→ 全屋自動進入低耗電節能待機',
      },
      {
        id: 'eco-humid',
        name: '濕度感知自動除濕',
        trigger: '室內濕度持續超過 65%',
        actions: ['自動啟動除濕機至目標 55% 舒適濕度', '能源管理面板即時更新運轉狀態'],
        activeRoomIds: ['eco-dehum', 'eco-energy'],
        voiceExample: '「啟動防潮除濕」→ 自動調濕並於達標後待機',
      },
      {
        id: 'eco-sleep',
        name: '夜間舒眠調溫省電',
        trigger: '晚間就寢時段自動觸發',
        actions: ['冷氣採兩段式舒眠溫控，減少半夜過冷耗電', '關閉書房與客廳待機插座'],
        activeRoomIds: ['eco-ac', 'eco-plug'],
        voiceExample: '「晚安節能」→ 啟動變頻冷氣夜間省電曲線',
      },
    ],
    voiceCardCommands: [
      { phrase: '「我出門了，啟動省電」', effect: '關閉客廳冷氣、電燈與電視待機插座' },
      { phrase: '「今天用電狀況如何？」', effect: '播報本日能源管理統計與目前待機設備' },
      { phrase: '「打開除濕機」', effect: '啟動除濕並維持室內 55% 乾爽濕度' },
      { phrase: '「我要睡覺了」', effect: '切換冷氣舒眠省電模式並關閉客廳待機電源' },
    ],
  },
  ent: {
    key: 'ent',
    title: '智慧娛樂方案',
    subtitle: '電視 · 聲霸 · 情境照明 · 語音控制',
    targetAudience: '適合影音家庭、新婚族群與假日居家聚會需求',
    baseSummary: '整合聯網電視、全景聲霸、可調光情境照明與語音控制，一句話切換觀影、聚會與休息氛圍。',
    devices: [
      {
        id: 'ent-tv',
        name: '65 吋 4K 智慧連網電視',
        room: '客廳主牆',
        unitPrice: 28900,
        defaultQty: 1,
        maxQty: 2,
        role: '支援語音搜尋頻道與串流內容，並可搭配智慧型儀表板大螢幕顯示',
        voicePrompt: '「打開電視，切換電影頻道」',
        coords: { x: 54, y: 26 },
      },
      {
        id: 'ent-soundbar',
        name: '無線環繞聲霸系統',
        room: '電視櫃下方',
        unitPrice: 11900,
        defaultQty: 1,
        maxQty: 2,
        role: '與電視連動開關機，支援清晰人聲與手機無線音樂串流',
        voicePrompt: '「開啟清晰人聲模式」',
        coords: { x: 54, y: 46 },
      },
      {
        id: 'ent-light',
        name: '智慧調光與情境照明燈組',
        room: '客廳 / 軌道燈區',
        unitPrice: 2200,
        defaultQty: 3,
        maxQty: 6,
        role: '支援冷暖色溫無段調整，配合劇院或閱讀自由切換光線',
        voicePrompt: '「切換劇院柔和燈光」',
        coords: { x: 24, y: 56 },
      },
      {
        id: 'ent-voice',
        name: 'Matter 語音智慧中控音箱',
        room: '客廳中央',
        unitPrice: 2490,
        defaultQty: 1,
        maxQty: 3,
        role: '串聯支援 Matter 或相容協定之影音與照明裝置，免找多支遙控器',
        voicePrompt: '「切換為劇院模式」',
        coords: { x: 78, y: 52 },
      },
    ],
    scripts: [
      {
        id: 'ent-cinema',
        name: '家庭劇院聲光連動',
        trigger: '語音指令或一鍵劇院情境',
        actions: ['客廳軌道主燈漸暗至 15%，電視與聲霸同步開機', '自動切換至劇院音效與柔和背牆燈色'],
        activeRoomIds: ['ent-tv', 'ent-soundbar', 'ent-light'],
        voiceExample: '「我要看電影」→ 調暗情境照明並啟動電視與聲霸',
      },
      {
        id: 'ent-party',
        name: '親友聚會迎賓氛圍',
        trigger: '點選迎賓聚會情境',
        actions: ['照明切換為溫暖明亮色溫', '聲霸播放輕快背景音樂並待機迎賓'],
        activeRoomIds: ['ent-light', 'ent-soundbar', 'ent-voice'],
        voiceExample: '「朋友要來了」→ 客廳亮起迎賓暖光與背景音樂',
      },
      {
        id: 'ent-sleep',
        name: '深夜一鍵收尾',
        trigger: '語音「晚安」或睡前定時',
        actions: ['關閉電視與聲霸電源避免待機浪費', '保留低亮度走廊引導光 5 分鐘'],
        activeRoomIds: ['ent-tv', 'ent-voice', 'ent-light'],
        voiceExample: '「晚安，全部關掉」→ 關閉客廳影音設備並延遲熄燈',
      },
    ],
    voiceCardCommands: [
      { phrase: '「打開劇院模式」', effect: '開啟電視與聲霸，客廳燈自動調暗' },
      { phrase: '「客廳燈光調亮」', effect: '將智慧照明切換至日常閱讀白光' },
      { phrase: '「音量小聲一點」', effect: '聲霸降低音量並啟動夜間清晰人聲' },
      { phrase: '「晚安，全部關掉」', effect: '關閉所有客廳影音設備與主要照明' },
    ],
  },
};

export const LIGHTING_CATEGORIES: LightingCategory[] = [
  {
    id: 'elder_lighting',
    title: '銀髮安心照明',
    subtitle: '人體感應 · 夜間安全微光 · 語音控制',
    target: '高齡長輩與三代同堂居家動線',
    highlights: [
      '床邊、走廊與浴廁人體感應自動亮燈，避免半夜摸黑起身風險',
      '可搭配語音控制與大型實體開關，不用學習複雜手機介面',
      '由全國電子工程專員與照明合作設計師共同到府場勘規劃亮度與無眩光位置',
    ],
    estimatedRange: '工程與設備依空間坪數場勘後統一報價',
    workflowNote: '門市預約 → 合作設計師與工程專員共同場勘 → 統一報價與施工驗收',
  },
  {
    id: 'whole_home_lighting',
    title: '全屋智慧照明',
    subtitle: '語音控制 · 智慧調光 · 分區節能',
    target: '新成屋裝潢、翻新宅與 2–3 房家庭',
    highlights: [
      '整合客廳、餐廳與臥室可調色溫／亮度燈具，隨作息切換日夜光色',
      '統一採契約規範報價、正式交易紀錄與售後協調窗口，杜絕私下交易風險',
      '可與階段二智慧家電連網設定整合為同一份全屋自動化情境腳本',
    ],
    estimatedRange: '透由商品毛利、工程抽成與透明報價單呈現',
    workflowNote: '支援 Matter 或相容調光設備，場勘時事前確認開關盒電源配置',
  },
  {
    id: 'scene_lighting',
    title: '客製情境照明',
    subtitle: '軌道燈具 · 氛圍調光 · 商空／娛樂連動',
    target: '重視居家設計感、影音劇院或工作室空間',
    highlights: [
      '結合軌道燈具、間接燈帶與影音娛樂情境連動，一鍵變換觀影或聚會光影',
      '由專業照明廠商與室內設計業者依裝潢美學客製配置，全國電子專員負責系統整合',
      '享完整保固、品質驗收與後續燈具／配件擴充維護',
    ],
    estimatedRange: '依設計師圖面與燈具數量統一合約報價',
    workflowNote: '門市展示體驗 → 設計師圖面確認 → 共同場勘 → 統一驗收保固',
  },
];

export const RENTAL_EQUIPMENT_ITEMS: RentalEquipmentItem[] = [
  {
    id: 'rental-pa',
    name: '高功率可攜式行動音響',
    spec: '適用街頭表演、公園團康與百人戶外宣導',
    singleDayRate: 650,
    monthlyRate: 4200,
    deposit: 2000,
  },
  {
    id: 'rental-mic',
    name: '雙無線手持麥克風組',
    spec: '抗干擾 UHF 頻段，含接收主機與電池組',
    singleDayRate: 300,
    monthlyRate: 1800,
    deposit: 1000,
  },
  {
    id: 'rental-mixer',
    name: '多軌數位混音器與線材組',
    spec: '支援樂器、麥克風與手機伴奏即時混音輸出',
    singleDayRate: 450,
    monthlyRate: 2800,
    deposit: 1500,
  },
  {
    id: 'rental-bundle',
    name: '社區活動影音全配組（音響+雙麥+混音+腳架）',
    spec: '適合校園活動、銀髮團康與小型發表會一站取還',
    singleDayRate: 1200,
    monthlyRate: 7500,
    deposit: 3500,
  },
];

export const COMMERCIAL_GOVERNANCE_NOTES = [
  '跨品牌智慧連網整合以支援 Matter 或其他相容技術的設備為限，到府場勘與服務前會由工程專員先行確認設備相容性。',
  'Home++ 全屋智慧照明整合採統一報價、交易紀錄、施工驗收及售後協調機制，避免私下交易風險並確保工程保固責任。',
  '門市電器租賃須依標準流程辦理押金、設備取還點檢、損壞賠償與預約調度規範；大型演唱會或舞台工程由具專業能力之合作廠商執行。',
  '政府節能家電補助、貨物稅退稅及高齡照護資源資訊，實際資格均依主管機關規定辦理。',
];

export const POC_METRICS_SUMMARY = {
  scope: '初期選定 3 間 Digital City 門市進行 3 個月概念驗證（PoC），每間配置 1 台 AI 機器人 + 4 台智慧型儀表板。',
  budgetTotal: '563.42 萬元（含中央 AI 與系統建置 250 萬、機器人與儀表板等設備、3 個月人力營運與 10% 風險預備金 51.22 萬）',
  kpis: [
    '顧客滿意度（CSAT）≥ 90%',
    '銀髮友善工具滿意度 ≥ 88%',
    '顧問預約履約率 ≥ 92%',
    'AI 自助完成率 ≥ 60%',
    '門市來客數 +10%',
    '人員訓練認證率 ≥ 70%',
  ],
  disclaimer: '註：上述預算金額與績效指標皆為企劃試營運階段之假設性估算與目標，須透過實際營運數據驗證，不代表已達成的成果。',
};

import {
  ADVISOR_NAMES_EN,
  COMMERCIAL_GOVERNANCE_NOTES_EN,
  evaluateLifestyleProfileEn,
  EXPERIENCE_PACKAGES_EN,
  FOUR_ASSIST_MECHANISMS_EN,
  LIGHTING_CATEGORIES_EN,
  OMO_STEPS_EN,
  PAGE_ITEMS_EN,
  POC_METRICS_SUMMARY_EN,
  QUIZ_OPTIONS_EN,
  RENTAL_EQUIPMENT_ITEMS_EN,
  STORE_LOCATIONS_EN,
} from './smartHeartDataEn';

export function getPageItems(lang: 'zh' | 'en') {
  return lang === 'en' ? PAGE_ITEMS_EN : PAGE_ITEMS;
}

export function getOmoSteps(lang: 'zh' | 'en') {
  return lang === 'en' ? OMO_STEPS_EN : OMO_STEPS;
}

export function getFourAssistMechanisms(lang: 'zh' | 'en') {
  return lang === 'en' ? FOUR_ASSIST_MECHANISMS_EN : FOUR_ASSIST_MECHANISMS;
}

export function getQuizOptions(lang: 'zh' | 'en') {
  return lang === 'en' ? QUIZ_OPTIONS_EN : QUIZ_OPTIONS;
}

export function getStoreLocations(lang: 'zh' | 'en') {
  return lang === 'en' ? STORE_LOCATIONS_EN : STORE_LOCATIONS;
}

export function getAdvisorNames(lang: 'zh' | 'en') {
  return lang === 'en' ? ADVISOR_NAMES_EN : ADVISOR_NAMES;
}

export function evaluateLifestyleProfileByLang(quiz: QuizState, lang: 'zh' | 'en') {
  return lang === 'en' ? evaluateLifestyleProfileEn(quiz) : evaluateLifestyleProfile(quiz);
}

export function getExperiencePackages(lang: 'zh' | 'en') {
  return lang === 'en' ? EXPERIENCE_PACKAGES_EN : EXPERIENCE_PACKAGES;
}

export function getLightingCategories(lang: 'zh' | 'en') {
  return lang === 'en' ? LIGHTING_CATEGORIES_EN : LIGHTING_CATEGORIES;
}

export function getRentalEquipmentItems(lang: 'zh' | 'en') {
  return lang === 'en' ? RENTAL_EQUIPMENT_ITEMS_EN : RENTAL_EQUIPMENT_ITEMS;
}

export function getCommercialGovernanceNotes(lang: 'zh' | 'en') {
  return lang === 'en' ? COMMERCIAL_GOVERNANCE_NOTES_EN : COMMERCIAL_GOVERNANCE_NOTES;
}

export function getPocMetricsSummary(lang: 'zh' | 'en') {
  return lang === 'en' ? POC_METRICS_SUMMARY_EN : POC_METRICS_SUMMARY;
}

