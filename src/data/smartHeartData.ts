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

export const OMO_STEPS: OmoStep[] = [
  {
    id: 'online-triage',
    stepNumber: '01',
    title: '線上精準問診',
    shortTitle: '線上問診',
    summary: '官網與 App 提供 3 分鐘居家生活情境測驗，自動生成生活型態代碼並完成門市預約。',
    customerAction: '填寫房型、成員與生活情境偏好，選擇期望體驗時段或由家屬協助預約。',
    frontlineSupport: '系統自動指派認證門市顧問，提前推播顧客姓名、預約時間與需求摘要。',
    backendSystem: 'SmartHeart API 即時生成專屬預約代碼、生活型態代碼與初步補助資格標籤。',
    deliverable: '生活型態代碼 + 門市預約代碼',
    timingNote: '線上約 3 分鐘完成',
  },
  {
    id: 'store-lab',
    stepNumber: '02',
    title: '門市情境體驗',
    shortTitle: '門市體驗',
    summary: '於門市「Smart Living Lab 智慧體驗區」透過實機聯動與 SmartPlanner，感受真實居家情境。',
    customerAction: '親自操作語音控制、大字體介面與家電連動情境，確認初步想要的方案。',
    frontlineSupport: '顧問使用 SmartPlanner 平板模組與大螢幕解說，並搭配語音輔助降低規格理解門檻。',
    backendSystem: '智慧體驗區情境聯動控制器同步切換燈光、冷氣、偵測器與緊急按鈕示範。',
    deliverable: '初步設備清單與體驗包選配',
    timingNote: '門市體驗約 30–45 分鐘',
  },
  {
    id: 'home-survey',
    stepNumber: '03',
    title: '到府精準量測',
    shortTitle: '到府量測',
    summary: '技術顧問親赴家中檢測 Wi-Fi 訊號死角、插座配置與現有家電相容性，避免買錯裝不了。',
    customerAction: '配合專人到府量測各房間網路覆蓋與家電擺放動線，確認最終施工位置。',
    frontlineSupport: '技術顧問逐房實測無線訊號強度與電源配置，同步說明補助或長照資源銜接方式。',
    backendSystem: '產出「全屋智慧診斷圖表」與精準報價單，可折抵到府診斷費 $800（滿 $2,500 適用）。',
    deliverable: '全屋智慧診斷報告 + 最終報價單',
    timingNote: '到府評估約 45–60 分鐘',
  },
  {
    id: 'one-stop-install',
    stepNumber: '04',
    title: '一站式連網安裝',
    shortTitle: '連網安裝',
    summary: '專業安裝團隊完成硬體定位、跨品牌 Matter 協定連網整合與離家／睡眠自動化腳本設定。',
    customerAction: '驗收現場安裝成果，並跟著安裝工程師實際試說一次語音指令與 App 基本操作。',
    frontlineSupport: '完成主機定位、裝置配對、語音助理對接與離家／睡眠等情境腳本測試。',
    backendSystem: '建立家戶專屬智慧家電管理系統（IoT Hub），寫入裝置清單與穩定性基線。',
    deliverable: '全屋跨品牌連網完成 + 自動化腳本啟用',
    timingNote: '標準完工約 2–3 小時',
  },
  {
    id: 'aftercare-checkup',
    stepNumber: '05',
    title: '售後暖心教學與健檢',
    shortTitle: '暖心健檢',
    summary: '交付大型字體客製化語音指令卡，並於第 7 天與第 30 天主動進行遠端連線品質健檢。',
    customerAction: '於家中張貼大字體語音指令卡，接收第 7 天與第 30 天遠端健檢並加入 Home++。',
    frontlineSupport: '提供印製清楚的大字體指令卡與電話/遠端關懷，協助長輩與家人輕鬆上手。',
    backendSystem: '自動排程遠端連線品質健檢、濾網與濾芯耗材更換提醒，以及點數折抵帳務。',
    deliverable: '大型字體客製化語音指令卡 + 第 7/30 天健檢',
    timingNote: '持續守護不間斷',
  },
  {
    id: 'senior-subsidy-lane',
    stepNumber: '輔',
    title: '銀髮友善預約與補助查詢',
    shortTitle: '銀髮與補助',
    summary: '專為長輩與代辦家屬設計的大字體與語音預約通道，整合政府節能補助與長照輔具轉介說明。',
    customerAction: '透過大字體介面、語音輔助或由子女代為預約，先掌握可能符合的政府補助方向。',
    frontlineSupport: '門市直接推播專屬顧問姓名、預約時間與初步補助資料分析，降低資訊落差。',
    backendSystem: 'SmartHeart API 自動生成預約代碼與補助資格標籤，協助銜接特約輔具與救援單位。',
    deliverable: '預約代碼 + 初步補助與資源轉介清單',
    timingNote: '依主管機關規定辦理',
  },
];

export const QUIZ_OPTIONS = {
  homeTypes: [
    { id: 'studio', label: '套房 / 1 房 1 廳', desc: '約 10–18 坪，單層好掌握' },
    { id: 'two_room', label: '2 房 1 廳標準宅', desc: '約 18–28 坪，小家庭常見' },
    { id: 'three_room', label: '3 房 2 廳家庭宅', desc: '約 28–42 坪，需注意隔間 Wi-Fi' },
    { id: 'townhouse', label: '透天厝 / 大坪數', desc: '跨樓層動線與 Mesh 網路需求較高' },
  ],
  households: [
    { id: 'couple', label: '獨居或兩人世界', desc: '重視下班便利、節能與居家安全' },
    { id: 'with_elder', label: '家有長輩同住 / 銀髮獨居', desc: '需要防跌偵測、大字體與緊急聯絡' },
    { id: 'pet_newlywed', label: '新婚夫妻與毛孩', desc: '在意遠端看顧、空氣清淨與溫濕穩定' },
    { id: 'multigen', label: '三代同堂 / 親子家庭', desc: '同時兼顧長輩安全與客廳娛樂' },
  ],
  techComforts: [
    { id: 'beginner', label: '完全新手，希望越簡單越好', desc: 'Prefer 語音一句話或實體大按鈕' },
    { id: 'basic', label: '會用 LINE 與基本手機 App', desc: '能接收手機通知並偶爾調整設定' },
    { id: 'advanced', label: '熟悉智慧家電與自動化設定', desc: '想整合跨品牌感測與情境腳本' },
  ],
  budgets: [
    { id: 'entry', label: 'NT$ 15,000 以下', desc: '先從核心痛點 2–4 台設備開始' },
    { id: 'standard', label: 'NT$ 15,000 – 45,000', desc: '客廳與重點房間完整連動' },
    { id: 'full', label: 'NT$ 45,000 以上', desc: '全屋節能冷氣、照明與守護一次到位' },
  ],
};

export const STORE_LOCATIONS = [
  '台北數位概念體驗館（忠孝門市）',
  '新北板橋智慧生活旗艦店',
  '台中公益數位體驗門市',
  '高雄民族智慧居家旗艦店',
];

export const ADVISOR_NAMES: Record<PackageKey, string> = {
  elder: '陳淑芬 資深銀髮居家顧問',
  eco: '林志明 節能智慧規劃師',
  ent: '張凱翔 影音聯網架構師',
};

export function evaluateLifestyleProfile(quiz: QuizState): LifestyleProfile {
  const hasElder = quiz.household === 'with_elder' || quiz.household === 'multigen' || quiz.scenarios.includes('elder');
  const hasEco = quiz.scenarios.includes('eco');
  const hasEnt = quiz.scenarios.includes('ent');

  if (hasElder && (quiz.scenarios[0] === 'elder' || quiz.household === 'with_elder')) {
    return {
      code: 'SH-ELDER-01',
      label: '銀髮安心養生型',
      recommendedPackage: 'elder',
      summary: '以「不改變長輩習慣」為核心，透過跌倒感應、智慧門鎖與夜間微光連動，搭配大字體語音指令卡，讓家人遠端也放心。',
      subsidyGuidance: [
        '住宅家電汰舊換新節能補助：若同步汰換 1 級能效冷氣或冰箱，可依經濟部當期辦法申請補助。',
        '購買節能電器減徵貨物稅：符合財政部 1、2 級能效冷暖氣機、除濕機與電冰箱可申請退稅。',
        '長照 2.0 輔具與緊急救援轉介：顧問可協助評估並轉介政府特約輔具及緊急救援服務單位。',
      ],
      advisorFocus: '優先規劃語音直覺控制與床邊緊急呼叫按鈕，減少手機操作負擔。',
    };
  }

  if (quiz.household === 'pet_newlywed' && !hasEnt) {
    return {
      code: 'SH-PET-03',
      label: '寵物新婚守護型',
      recommendedPackage: 'eco',
      summary: '針對上班時段不在家的毛孩與新婚家庭，自動維持室內恆溫除濕，並透過智慧插座看板掌握電費不爆表。',
      subsidyGuidance: [
        '住宅家電汰舊換新節能補助：搭配 1 級能效變頻冷氣，可依主管機關規定評估申請。',
        '節能電器貨物稅退稅：選購符合 1、2 級能效之除濕機與空調設備，於期限內申請退還減徵稅額。',
      ],
      advisorFocus: '重點示範離家自動控溫除濕腳本與寵物居家溫濕度異常推播。',
    };
  }

  if (hasEnt && !hasEco) {
    return {
      code: 'SH-ENT-04',
      label: '智慧影音享樂型',
      recommendedPackage: 'ent',
      summary: '串聯大尺寸聯網電視、全景聲霸與情境調光燈條，一聲指令就能把客廳切換為劇院模式或聚會氛圍。',
      subsidyGuidance: [
        '若同時汰換客廳高耗能冷氣，可一併檢視經濟部節能補助與貨物稅減徵資格。',
        '安裝團隊將同步處理電視與聲霸的 Matter / HDMI eARC 連動，免除複雜接線。',
      ],
      advisorFocus: '門市安排於智慧影音體驗區實測環繞音效與一句話劇院連動。',
    };
  }

  return {
    code: 'SH-ECO-02',
    label: '節能舒居效率型',
    recommendedPackage: 'eco',
    summary: '透過變頻冷氣、智慧除濕機與能源監測插座連動，在維持舒適體感的同時自動避開尖峰浪費，電費看得見也省得下。',
    subsidyGuidance: [
      '住宅家電汰舊換新節能補助：汰換老舊冷氣或冰箱為 1 級能效機種，可依政府公告資格申請。',
      '節能電器貨物稅減徵：新購 1、2 級能效冷氣、除濕機，最高可依規申請減徵退稅。',
    ],
    advisorFocus: '試算高耗能老舊家電更換前後用電差異，並設定自動離家斷電待機。',
  };
}

export const EXPERIENCE_PACKAGES: Record<PackageKey, ExperiencePackage> = {
  elder: {
    key: 'elder',
    title: 'A. 銀髮安心生活包',
    subtitle: '跌倒感應 · 智慧門鎖 · 溫濕度連動 · 緊急按鈕',
    targetAudience: '適合高齡獨居、三代同堂或家有長輩之家庭',
    baseSummary: '免去繁瑣手機設定，結合無感環境偵測與大按鍵緊急通知，兼顧長輩尊嚴與子女安心。',
    devices: [
      {
        id: 'elder-fall',
        name: '毫米波跌倒與起夜感應器',
        room: '主臥 / 浴廁門口',
        unitPrice: 3600,
        defaultQty: 2,
        maxQty: 4,
        role: '無攝影機隱私偵測，夜間下床自動開小夜燈，異常停留即時通報',
        voicePrompt: '夜間離床自動亮起走廊柔光',
        coords: { x: 24, y: 34 },
      },
      {
        id: 'elder-lock',
        name: '防忘鎖大字體指紋智慧門鎖',
        room: '玄關大門',
        unitPrice: 12800,
        defaultQty: 1,
        maxQty: 2,
        role: '出門自動上鎖不擔心忘記帶鑰匙，開門狀態可通知家人',
        voicePrompt: '大門已確實上鎖，安心出門',
        coords: { x: 18, y: 74 },
      },
      {
        id: 'elder-climate',
        name: '智慧溫濕度感測與冷氣連動器',
        room: '客廳 / 長輩房',
        unitPrice: 1450,
        defaultQty: 2,
        maxQty: 4,
        role: '室內高於 29°C 自動開啟冷氣除濕，預防長輩悶熱中暑',
        voicePrompt: '「小愛／家裡好熱，幫我開涼一點」',
        coords: { x: 64, y: 38 },
      },
      {
        id: 'elder-sos',
        name: '床頭無線大按鈕緊急求救鈴',
        room: '床頭 / 浴室',
        unitPrice: 980,
        defaultQty: 2,
        maxQty: 4,
        role: '單手一按立即觸發室內聲光提醒與家屬手機即時通知',
        voicePrompt: '一按即撥通知指定聯絡人',
        coords: { x: 78, y: 68 },
      },
    ],
    scripts: [
      {
        id: 'elder-night',
        name: '夜間起夜微光守護',
        trigger: '凌晨感測長輩下床移動',
        actions: ['床邊與走廊夜燈漸亮至 20% 柔光避免刺眼', '若浴室停留超過 25 分鐘未移動，通知家屬手機'],
        activeRoomIds: ['elder-fall', 'elder-sos'],
        voiceExample: '「我要睡覺了」→ 自動關閉客廳燈，開啟起夜偵測模式',
      },
      {
        id: 'elder-heat',
        name: '夏日防悶熱自動控溫',
        trigger: '室內溫度超過 29°C 或濕度高於 75%',
        actions: ['自動啟動客廳冷氣至舒適 26°C 舒眠風', '提醒補充水分並同步顯示於大字體面板'],
        activeRoomIds: ['elder-climate'],
        voiceExample: '「現在會不會太熱？」→ 語音回報室溫並詢問是否開冷氣',
      },
      {
        id: 'elder-leave',
        name: '離家安全總檢查',
        trigger: '玄關智慧門鎖上鎖且室內無移動',
        actions: ['確認瓦斯遮斷與主要插座待機關閉', '發送「長輩已安全出門」簡訊通知指定家人'],
        activeRoomIds: ['elder-lock', 'elder-climate'],
        voiceExample: '「我出門買菜囉」→ 門鎖自動反鎖並檢查電器安全',
      },
    ],
    voiceCardCommands: [
      { phrase: '「早安，開客廳燈」', effect: '開啟客廳照明並語音播報今日天氣與室溫' },
      { phrase: '「家裡好熱，開冷氣」', effect: '自動開啟冷氣並設定於舒適 26 度' },
      { phrase: '「我要睡覺了」', effect: '關閉客廳電視與電燈，啟動床邊起夜感應' },
      { phrase: '「請幫忙打給兒子」', effect: '透過智慧音箱立即語音通話聯繫指定家人' },
    ],
  },
  eco: {
    key: 'eco',
    title: 'B. 節能省電生活包',
    subtitle: '冷氣 · 除濕機 · 智慧插座 · 能源看板',
    targetAudience: '適合重視電費管理、小家庭、上班族與毛孩家庭',
    baseSummary: '掌握家中每一度電的去向，透過人離自動關機與高濕度啟動除濕，兼顧舒爽體感與省電荷包。',
    devices: [
      {
        id: 'eco-ac',
        name: '1 級能效變頻冷暖智慧聯網套件',
        room: '客廳 / 主臥',
        unitPrice: 2400,
        defaultQty: 2,
        maxQty: 4,
        role: '手機遠端預開冷氣與離家自動關閉，支援舒眠曲線自動調溫',
        voicePrompt: '「設定冷氣 26 度舒眠節能」',
        coords: { x: 58, y: 34 },
      },
      {
        id: 'eco-dehum',
        name: '智慧連網除濕機控制模組',
        room: '更衣室 / 客廳',
        unitPrice: 12900,
        defaultQty: 1,
        maxQty: 2,
        role: '濕度超過 65% 自動運轉、滿水推播提醒，守護毛孩與衣物乾爽',
        voicePrompt: '「濕度太高時自動開除濕」',
        coords: { x: 26, y: 42 },
      },
      {
        id: 'eco-plug',
        name: '電量計量型智慧防過載插座',
        room: '電視櫃 / 書房 / 廚房',
        unitPrice: 690,
        defaultQty: 3,
        maxQty: 8,
        role: '即時統計待機耗電，睡覺與離家一鍵切斷不必要待命電源',
        voicePrompt: '「關閉書房待機電源」',
        coords: { x: 76, y: 66 },
      },
      {
        id: 'eco-board',
        name: '居家即時能源看板顯示面板',
        room: '玄關 / 餐桌旁',
        unitPrice: 2800,
        defaultQty: 1,
        maxQty: 2,
        role: '一覽今日用電度數、預估電費與環境溫濕度趨勢',
        voicePrompt: '「今天用了多少電？」',
        coords: { x: 20, y: 74 },
      },
    ],
    scripts: [
      {
        id: 'eco-leave',
        name: '全屋離家節能模式',
        trigger: '全家手機離開居家範圍 200 公尺',
        actions: ['自動關閉冷氣與非必要照明', '切換智慧插座切斷娛樂設備待機耗電（保留冰箱與毛孩區）'],
        activeRoomIds: ['eco-ac', 'eco-plug', 'eco-board'],
        voiceExample: '「大家都出門了」→ 全屋進入低耗電節能狀態',
      },
      {
        id: 'eco-humid',
        name: '梅雨季自動除濕防霉',
        trigger: '室內相對濕度持續 15 分鐘 > 68%',
        actions: ['啟動除濕機至目標濕度 55%', '門窗感測開啟超過 3 分鐘則暫停除濕避免白費電'],
        activeRoomIds: ['eco-dehum', 'eco-board'],
        voiceExample: '「啟動防霉除濕」→ 自動調整除濕強度並定時關閉',
      },
      {
        id: 'eco-sleep',
        name: '睡眠曲線省電模式',
        trigger: '每日 23:00 或點擊睡眠情境',
        actions: ['冷氣前 2 小時 25°C、深夜自動升至 27°C', '客廳能源看板進入深色微光省電待機'],
        activeRoomIds: ['eco-ac', 'eco-plug'],
        voiceExample: '「晚安模式」→ 啟動夜間舒眠調溫曲線',
      },
    ],
    voiceCardCommands: [
      { phrase: '「我出門了，啟動省電模式」', effect: '關閉客廳冷氣、電燈與電視待機插座' },
      { phrase: '「今天用電量如何？」', effect: '語音播報本日累計用電度數與節電比較' },
      { phrase: '「打開房間除濕機」', effect: '設定為 55% 舒適除濕並於 4 小時後自動關機' },
      { phrase: '「我要睡覺了」', effect: '啟動變頻冷氣舒眠省電曲線' },
    ],
  },
  ent: {
    key: 'ent',
    title: 'C. 智慧娛樂生活包',
    subtitle: '大尺寸電視 · 聲霸 · 情境燈光 · 語音控制',
    targetAudience: '適合影音愛好者、新婚家庭與假日居家聚會需求',
    baseSummary: '整合聲光影設備與 Matter 智慧燈具，不必在五支遙控器間切換，一句話進入劇院、球賽或微醺音樂情境。',
    devices: [
      {
        id: 'ent-tv',
        name: '65 吋 4K 連網智慧劇院電視',
        room: '客廳主牆',
        unitPrice: 28900,
        defaultQty: 1,
        maxQty: 2,
        role: '支援語音搜尋頻道與串流平台，可作為家中大螢幕控制面板',
        voicePrompt: '「打開電視，看電影」',
        coords: { x: 54, y: 26 },
      },
      {
        id: 'ent-soundbar',
        name: 'Dolby Atmos 連網全景聲霸',
        room: '電視櫃下方',
        unitPrice: 11900,
        defaultQty: 1,
        maxQty: 2,
        role: '與電視同步開關，支援手機音樂無損串流與夜間人聲清晰模式',
        voicePrompt: '「開啟夜間清楚人聲模式」',
        coords: { x: 54, y: 46 },
      },
      {
        id: 'ent-light',
        name: 'Matter 可調色溫情境燈光組',
        room: '客廳 / 沙發背牆',
        unitPrice: 1850,
        defaultQty: 3,
        maxQty: 6,
        role: '依據電影、閱讀或聚會需求無段變換暖黃與明亮白光',
        voicePrompt: '「切換成看電影燈光」',
        coords: { x: 24, y: 56 },
      },
      {
        id: 'ent-hub',
        name: 'Matter 語音智慧家庭中控音箱',
        room: '客廳中央',
        unitPrice: 2490,
        defaultQty: 1,
        maxQty: 3,
        role: '串聯跨品牌燈具、電視與空調，一呼即應免找遙控器',
        voicePrompt: '「哈囉智慧家，播放輕音樂」',
        coords: { x: 78, y: 52 },
      },
    ],
    scripts: [
      {
        id: 'ent-cinema',
        name: '一鍵家庭劇院模式',
        trigger: '語音指令或點選「劇院模式」',
        actions: ['客廳主燈漸暗至 10%，背牆氛圍燈切換柔和暖橘光', '電視與聲霸連動開機並切換至劇院音效'],
        activeRoomIds: ['ent-tv', 'ent-soundbar', 'ent-light'],
        voiceExample: '「我要看電影」→ 燈光自動調暗、聲霸開啟劇院環繞',
      },
      {
        id: 'ent-party',
        name: '親友聚會迎賓模式',
        trigger: '假日傍晚或手動觸發聚會情境',
        actions: ['客廳切換明亮溫暖光線，聲霸自動播放輕快背景音樂', '電視待機顯示相片輪播或歡迎畫面'],
        activeRoomIds: ['ent-light', 'ent-soundbar', 'ent-hub'],
        voiceExample: '「朋友要來了」→ 客廳亮起迎賓暖光與背景音樂',
      },
      {
        id: 'ent-sleep',
        name: '深夜靜音收尾模式',
        trigger: '23:30 後或語音「晚安」',
        actions: ['電視與聲霸自動關機，避免忘記關機耗電', '保留玄關微光 5 分鐘方便前往臥室'],
        activeRoomIds: ['ent-tv', 'ent-hub', 'ent-light'],
        voiceExample: '「我要睡覺了」→ 關閉所有影音設備並延遲關燈',
      },
    ],
    voiceCardCommands: [
      { phrase: '「打開劇院模式」', effect: '開電視與聲霸，客廳燈自動調暗至 10%' },
      { phrase: '「燈光調亮一點」', effect: '將沙發區照明調整為閱讀專用自然白光' },
      { phrase: '「電視音量小聲一點」', effect: '聲霸降低音量並啟用人聲增強模式' },
      { phrase: '「晚安，全部關掉」', effect: '關閉客廳電視、聲霸與主要燈光' },
    ],
  },
};

export const MEMBERSHIP_RULES = [
  '月繳尊榮會員須完成連續 12 個月訂閱，始得領取完整年度回購抵用券及免費到府舊家電回收福利；年繳會員依合約約定開放使用。',
  '年度回購抵用券（面額 $500 × 2 張，合計 $1,000）須符合指定消費門檻，且不可兌換現金或找零。',
  '消費集點折抵、回購抵用券及其他優惠皆設有使用上限與有效期限，避免重複補貼。',
  '到府家電健檢與舊家電回收須提前透過 App 或門市預約時段並依服務範圍安排（免費回收每次最多 2 台指定家電，限標準搬運範圍，特殊拆卸及高風險搬運另行評估）。',
  '所有多階服務與政府補助說明均屬規劃與資格引導內容，政府補助依主管機關規定及個別資格辦理，不視為直接折扣或保證取得收益。',
];
