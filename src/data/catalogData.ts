import acImg from '../assets/images/catalog_air_conditioner_1797304140428.jpg';
import airLivingImg from '../assets/images/catalog_air_living_1797304141575.jpg';
import lightingAudioImg from '../assets/images/catalog_lighting_audio_1797304142422.jpg';
import fridgeImg from '../assets/images/catalog_refrigerator_1797304140987.jpg';
import tvImg from '../assets/images/catalog_smart_tv_1797304140594.jpg';
import washerImg from '../assets/images/catalog_washer_dryer_1797304141329.jpg';
import { AppLang } from '../contexts/LanguageContext';
import { PackageKey } from './smartHeartData';

export type CatalogCategoryId =
  | 'all'
  | 'ac'
  | 'fridge'
  | 'washer'
  | 'tv'
  | 'air_living'
  | 'lighting_audio';

export type PriceTierId = 'all' | 'under_15k' | '15k_35k' | 'over_35k';

export type SortMode = 'featured' | 'price_asc' | 'price_desc';

export interface BrandPartner {
  id: string;
  name: string;
  taglineZh: string;
  taglineEn: string;
  focusCategories: Exclude<CatalogCategoryId, 'all'>[];
}

export interface CatalogProduct {
  id: string;
  brand: string;
  category: Exclude<CatalogCategoryId, 'all'>;
  nameZh: string;
  nameEn: string;
  modelCode: string;
  referencePrice: number;
  priceNoteZh: string;
  priceNoteEn: string;
  highlightsZh: string;
  highlightsEn: string;
  advisorTipZh: string;
  advisorTipEn: string;
  smartProtocol: 'Matter / Wi-Fi' | 'Wi-Fi / App' | 'IR / Smart Plug' | 'Rental / Pro AV';
  subsidyEligible: boolean;
  seniorFriendly: boolean;
  recommendedPackage: PackageKey;
  imageUrl: string;
  elifeSearchKeyword: string;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    id: 'Panasonic',
    name: 'Panasonic',
    taglineZh: '日系一級節能與全屋空調冰箱主力',
    taglineEn: 'Japanese Tier-1 energy efficiency & whole-home appliances',
    focusCategories: ['ac', 'fridge', 'washer', 'air_living'],
  },
  {
    id: 'HITACHI',
    name: 'HITACHI 日立',
    taglineZh: '日本原裝變頻冰箱與低噪變頻空調',
    taglineEn: 'Precision Japanese multi-door fridges & quiet inverter AC',
    focusCategories: ['ac', 'fridge', 'air_living'],
  },
  {
    id: 'DAIKIN',
    name: 'DAIKIN 大金',
    taglineZh: '溫濕雙控變頻冷暖與空間舒適專家',
    taglineEn: 'Humidity & temperature inverter climate control leader',
    focusCategories: ['ac', 'air_living'],
  },
  {
    id: 'LG',
    name: 'LG',
    taglineZh: 'ThinQ 跨裝置連網、洗烘護衣與 OLED',
    taglineEn: 'ThinQ connected laundry, fridge & OLED ecosystem',
    focusCategories: ['washer', 'fridge', 'tv', 'air_living'],
  },
  {
    id: 'Samsung',
    name: 'Samsung',
    taglineZh: 'SmartThings 整合、QLED 劇院與 AI 家電',
    taglineEn: 'SmartThings hub ecosystem, QLED cinema & AI laundry',
    focusCategories: ['tv', 'fridge', 'washer'],
  },
  {
    id: 'SONY',
    name: 'SONY',
    taglineZh: 'BRAVIA 旗艦畫質與聲霸家庭劇院',
    taglineEn: 'Flagship BRAVIA 4K/OLED visuals & spatial soundbars',
    focusCategories: ['tv'],
  },
  {
    id: 'Philips',
    name: 'Philips',
    taglineZh: 'Hue 智慧調光、人體感應燈與健康照明',
    taglineEn: 'Smart dimming, motion safety lights & Home++ lighting',
    focusCategories: ['lighting_audio'],
  },
  {
    id: 'Dyson',
    name: 'Dyson',
    taglineZh: 'HEPA 空氣清淨氣流與無線居家清潔',
    taglineEn: 'HEPA air purification & cord-free home care',
    focusCategories: ['air_living'],
  },
  {
    id: 'CHIMEI',
    name: 'CHIMEI 奇美',
    taglineZh: '高 CP 值大尺寸電視與節能生活家電',
    taglineEn: 'High-value large displays & Taiwan home appliances',
    focusCategories: ['tv', 'ac'],
  },
  {
    id: 'MIPRO',
    name: 'MIPRO / AV Rental',
    taglineZh: '門市活動行動音響與無線麥克風租賃',
    taglineEn: 'Store portable PA systems & wireless mic rentals',
    focusCategories: ['lighting_audio'],
  },
];

export const CATALOG_CATEGORIES: {
  id: CatalogCategoryId;
  labelZh: string;
  labelEn: string;
}[] = [
  { id: 'all', labelZh: '全部類型', labelEn: 'All Categories' },
  { id: 'ac', labelZh: '變頻冷暖空調', labelEn: 'Inverter AC' },
  { id: 'fridge', labelZh: '智慧節能冰箱', labelEn: 'Smart Fridges' },
  { id: 'washer', labelZh: '洗脫烘洗衣機', labelEn: 'Washer & Dryer' },
  { id: 'tv', labelZh: '大尺寸電視影音', labelEn: '4K TV & Cinema' },
  { id: 'air_living', labelZh: '空氣清淨／除濕', labelEn: 'Air & Dehumidifiers' },
  { id: 'lighting_audio', labelZh: '智慧照明／活動租賃', labelEn: 'Lighting & Rental AV' },
];

export const PRICE_TIERS: {
  id: PriceTierId;
  labelZh: string;
  labelEn: string;
}[] = [
  { id: 'all', labelZh: '全部價位', labelEn: 'All Prices' },
  { id: 'under_15k', labelZh: 'NT$ 15,000 以下', labelEn: 'Under NT$ 15,000' },
  { id: '15k_35k', labelZh: 'NT$ 15,000 – 35,000', labelEn: 'NT$ 15,000 – 35,000' },
  { id: 'over_35k', labelZh: 'NT$ 35,000 以上', labelEn: 'NT$ 35,000+' },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'panasonic-ac-vx',
    brand: 'Panasonic',
    category: 'ac',
    nameZh: '一級變頻冷暖智慧空調（4–6 坪）',
    nameEn: 'Tier-1 Inverter Smart Heat/Cool AC (4–6 Ping)',
    modelCode: 'CU/CS-VX 參考系列',
    referencePrice: 32900,
    priceNoteZh: '含標準安裝試算參考價',
    priceNoteEn: 'Ref. price incl. standard install',
    highlightsZh: 'nanoe X 抑菌淨化 · Wi-Fi 手機遠端溫控 · 支援能源補助申請',
    highlightsEn: 'nanoe X purification · Wi-Fi app control · Eco subsidy eligible',
    advisorTipZh: '顧問建議長輩房設定 26°C 夜間舒眠曲線，可搭配除濕機避免深夜過冷。',
    advisorTipEn: 'Advisors pair 26°C sleep curves for senior rooms to avoid overnight chill.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: true,
    seniorFriendly: true,
    recommendedPackage: 'eco',
    imageUrl: acImg,
    elifeSearchKeyword: 'Panasonic 變頻冷暖空調',
  },
  {
    id: 'daikin-ac-ohashi',
    brand: 'DAIKIN',
    category: 'ac',
    nameZh: '大關雙變頻溫濕雙控冷暖空調（5–7 坪）',
    nameEn: 'Ohashi Inverter Humidity & Temp AC (5–7 Ping)',
    modelCode: 'RXV/FTXV 參考系列',
    referencePrice: 38900,
    priceNoteZh: '含基本安裝參考區間',
    priceNoteEn: 'Ref. price incl. basic install',
    highlightsZh: '溫濕雙控防悶濕 · 一級能效 · 超低運轉分貝適合淺眠長輩',
    highlightsEn: 'Dual temp-humidity control · Tier-1 eco · Ultra-quiet sleep operation',
    advisorTipZh: '梅雨季不降過低溫也能除濕，長輩關節與呼吸更舒適，到府場勘可評估銅管走線。',
    advisorTipEn: 'Removes dampness without overcooling—ideal for seniors sensitive to drafts.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: true,
    seniorFriendly: true,
    recommendedPackage: 'eco',
    imageUrl: acImg,
    elifeSearchKeyword: '大金 變頻冷暖空調',
  },
  {
    id: 'hitachi-fridge-jp',
    brand: 'HITACHI',
    category: 'fridge',
    nameZh: '日本原裝五門變頻真空保鮮冰箱（475L）',
    nameEn: 'Japan-Made 5-Door Inverter Vacuum Fridge (475L)',
    modelCode: 'RHSF 參考系列',
    referencePrice: 54900,
    priceNoteZh: '大型家電配送含舊機標準回收',
    priceNoteEn: 'Includes delivery & standard old-unit haul-away',
    highlightsZh: '一級節能 · 真空冰溫保鮮 · 省力低重心抽屜設計',
    highlightsEn: 'Tier-1 efficiency · Vacuum chill · Ergonomic low-effort drawers',
    advisorTipZh: '適合三代同堂或常備藥膳食材家庭，配合汰舊換新節能補助更划算。',
    advisorTipEn: 'Easy-glide drawers and vacuum freshness suited for multi-gen households.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: true,
    seniorFriendly: true,
    recommendedPackage: 'eco',
    imageUrl: fridgeImg,
    elifeSearchKeyword: '日立 五門冰箱',
  },
  {
    id: 'lg-fridge-instaview',
    brand: 'LG',
    category: 'fridge',
    nameZh: 'ThinQ 敲敲看智慧變頻對開冰箱（525L）',
    nameEn: 'ThinQ InstaView Inverter Door-in-Door Fridge (525L)',
    modelCode: 'GR-QPL 參考系列',
    referencePrice: 46900,
    priceNoteZh: '支援 ThinQ 門未關提醒',
    priceNoteEn: 'Supports ThinQ door-ajar alerts',
    highlightsZh: '敲兩下看食材減少開門耗電 · 忘記關門 App 主動推播子女端',
    highlightsEn: 'Knock-twice glass view saves energy · Open-door alert to family phones',
    advisorTipZh: '長輩偶爾忘記關緊冰箱門時，App 會立刻通知同住家人與門市顧問追蹤。',
    advisorTipEn: 'Sends automatic open-door notifications to family members for added safety.',
    smartProtocol: 'Matter / Wi-Fi',
    subsidyEligible: true,
    seniorFriendly: true,
    recommendedPackage: 'elder',
    imageUrl: fridgeImg,
    elifeSearchKeyword: 'LG 敲敲看 冰箱',
  },
  {
    id: 'lg-washer-ai',
    brand: 'LG',
    category: 'washer',
    nameZh: 'AI DD 蒸氣洗脫烘滾筒洗衣機（15kg）',
    nameEn: 'AI DD Steam Washer-Dryer Combo (15kg)',
    modelCode: 'WD-S15 參考系列',
    referencePrice: 31900,
    priceNoteZh: '含水平校正與進排水安裝',
    priceNoteEn: 'Includes leveling & drain setup',
    highlightsZh: '省水標章 · 一體洗脫烘免搬濕衣 · 手機遠端提醒取衣',
    highlightsEn: 'Water-saving certified · All-in-one wash/dry · Mobile cycle alerts',
    advisorTipZh: '長輩不必提著重濕衣物上頂樓曬衣，雨天也能一次烘乾。',
    advisorTipEn: 'Eliminates carrying heavy wet laundry stairs—one touch from wash to dry.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'elder',
    imageUrl: washerImg,
    elifeSearchKeyword: 'LG 洗脫烘 洗衣機',
  },
  {
    id: 'samsung-washer-bespoke',
    brand: 'Samsung',
    category: 'washer',
    nameZh: 'Bespoke AI 智慧洗劑自動投入滾筒（16kg）',
    nameEn: 'Bespoke AI Auto-Dispense Front-Load Washer (16kg)',
    modelCode: 'WF16B 參考系列',
    referencePrice: 28900,
    priceNoteZh: '支援 SmartThings 能源管理',
    priceNoteEn: 'SmartThings Energy compatible',
    highlightsZh: '自動精準投放洗衣精 · 離峰排程省電 · 低震動高靜音',
    highlightsEn: 'Auto detergent dosing · Off-peak scheduling · Low-vibration motor',
    advisorTipZh: '自動投放一次可洗一個月，免去長輩每次倒洗衣精手抖或過量的困擾。',
    advisorTipEn: 'Holds detergent for weeks at a time so users never have to measure each load.',
    smartProtocol: 'Matter / Wi-Fi',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'eco',
    imageUrl: washerImg,
    elifeSearchKeyword: 'Samsung 滾筒洗衣機',
  },
  {
    id: 'sony-tv-bravia',
    brand: 'SONY',
    category: 'tv',
    nameZh: 'BRAVIA 65 型 4K Google TV 智慧連網顯示器',
    nameEn: 'BRAVIA 65" 4K Google TV Smart Display',
    modelCode: 'XR-65X 參考系列',
    referencePrice: 44900,
    priceNoteZh: '可加購無線聲霸同步劇院包',
    priceNoteEn: 'Pairs with optional wireless soundbar',
    highlightsZh: '語音搜尋頻道 · 清晰人聲模式 · Google TV 大字體介面設定',
    highlightsEn: 'Voice channel search · Clear dialogue boost · Large-UI Google TV',
    advisorTipZh: '安裝人員會現場設定中文語音遙控與長輩專屬常用頻道快捷鍵。',
    advisorTipEn: 'Technicians preset voice remote shortcuts and Dialogue Boost mode on site.',
    smartProtocol: 'Matter / Wi-Fi',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'ent',
    imageUrl: tvImg,
    elifeSearchKeyword: 'SONY 65吋 4K 電視',
  },
  {
    id: 'samsung-tv-qled',
    brand: 'Samsung',
    category: 'tv',
    nameZh: '55 型 4K QLED 量子電視 + 劇院聲霸組',
    nameEn: '55" 4K QLED Smart TV + Soundbar Bundle',
    modelCode: 'QA55Q 參考組合',
    referencePrice: 33800,
    priceNoteZh: 'SmartThings 電視中控 Hub 內建',
    priceNoteEn: 'Built-in SmartThings Matter Hub',
    highlightsZh: '內建 Matter 家庭中樞 · 一鍵切換劇院燈光 · 護眼低藍光',
    highlightsEn: 'Built-in Matter Hub · One-tap cinema scene · Eye-comfort dimming',
    advisorTipZh: '可作為客廳智慧中樞直接管理全屋相容設備，無須額外購買閘道器。',
    advisorTipEn: 'Acts as a Matter smart hub directly from the living room display.',
    smartProtocol: 'Matter / Wi-Fi',
    subsidyEligible: false,
    seniorFriendly: false,
    recommendedPackage: 'ent',
    imageUrl: tvImg,
    elifeSearchKeyword: 'Samsung 55吋 QLED 電視',
  },
  {
    id: 'chimei-tv-50',
    brand: 'CHIMEI',
    category: 'tv',
    nameZh: '50 型 4K HDR 語音連網液晶顯示器',
    nameEn: '50" 4K HDR Voice Smart LCD TV',
    modelCode: 'TL-50G 參考系列',
    referencePrice: 13900,
    priceNoteZh: '入門高 CP 值客臥首選',
    priceNoteEn: 'Value pick for guest or senior bedrooms',
    highlightsZh: '國語／台語語音搜尋 · 大字體遙控 · 護眼無閃頻背光',
    highlightsEn: 'Mandarin/Taiwanese voice search · Big-button remote · Flicker-free panel',
    advisorTipZh: '不到一萬五即可擁有語音換台，特別適合長輩臥室或小家庭第二台電視。',
    advisorTipEn: 'Accessible voice-controlled TV under NT$15k for bedrooms or compact homes.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'ent',
    imageUrl: tvImg,
    elifeSearchKeyword: '奇美 50吋 4K 電視',
  },
  {
    id: 'panasonic-dehum-eco',
    brand: 'Panasonic',
    category: 'air_living',
    nameZh: 'ECONAVI 14L 一級節能智慧除濕機',
    nameEn: 'ECONAVI 14L Tier-1 Smart Dehumidifier',
    modelCode: 'F-Y28 參考系列',
    referencePrice: 13800,
    priceNoteZh: '適用貨物稅退稅 $1,200 試算指引',
    priceNoteEn: 'Eligible for NT$1,200 tax refund guidance',
    highlightsZh: '一級能效可申請退稅 · 手機濕度聯動 · 滿水自動斷電與滑輪移動',
    highlightsEn: 'Tier-1 tax refund eligible · Humidity automation · Auto shutoff & casters',
    advisorTipZh: '濕度超過 65% 自動啟動，可與冷氣在 SmartPlanner 中串聯為防潮腳本。',
    advisorTipEn: 'Triggers automatically above 65% RH in SmartPlanner eco humidity scripts.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: true,
    seniorFriendly: true,
    recommendedPackage: 'eco',
    imageUrl: airLivingImg,
    elifeSearchKeyword: 'Panasonic 除濕機 14L',
  },
  {
    id: 'dyson-purifier-hp',
    brand: 'Dyson',
    category: 'air_living',
    nameZh: '三合一 HEPA 甲醛偵測涼暖空氣清淨機',
    nameEn: 'Purifier Hot+Cool HEPA Air Care System',
    modelCode: 'HP09 / HP10 參考系列',
    referencePrice: 23900,
    priceNoteZh: '含過敏原防護與冬季暖風',
    priceNoteEn: 'All-season HEPA & winter warmth',
    highlightsZh: '冬暖夏涼無葉片安全設計 · App 空氣品質紀錄 · 過敏與養寵家庭必備',
    highlightsEn: 'Bladeless child/pet-safe flow · Live AQI tracking · Instant winter heating',
    advisorTipZh: '無外露扇葉對幼兒與寵物更安全，寒流來襲時浴室外預熱特別貼心。',
    advisorTipEn: 'Bladeless design ensures pet and elder safety while warming chilly rooms.',
    smartProtocol: 'Wi-Fi / App',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'elder',
    imageUrl: airLivingImg,
    elifeSearchKeyword: 'Dyson 空氣清淨機 涼暖',
  },
  {
    id: 'philips-homepp-lighting',
    brand: 'Philips',
    category: 'lighting_audio',
    nameZh: 'Home++ 銀髮安心感應照明整合組',
    nameEn: 'Home++ Senior Motion & Safety Lighting Kit',
    modelCode: 'Home++ 合作照明方案',
    referencePrice: 11800,
    priceNoteZh: '含人體感應夜燈 + 智慧調光開關 + 場勘設計',
    priceNoteEn: 'Includes motion night lights, dimmer & design survey',
    highlightsZh: '起夜腳步感應柔光 · 語音一鍵關全燈 · 合作廠商標準保固驗收',
    highlightsEn: 'Automatic bedside step glow · Voice all-off · Unified contract warranty',
    advisorTipZh: '全國電子專員與合作照明設計師共同到府規劃，統一報價不私下加價。',
    advisorTipEn: 'Planned jointly by ELife engineers and partner designers with one unified quote.',
    smartProtocol: 'Matter / Wi-Fi',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'elder',
    imageUrl: lightingAudioImg,
    elifeSearchKeyword: 'Philips 智慧照明 感應燈',
  },
  {
    id: 'mipro-rental-pa',
    brand: 'MIPRO',
    category: 'lighting_audio',
    nameZh: '門市租賃｜無線行動擴音音響與雙麥組',
    nameEn: 'Store Rental | Portable PA Speaker & Dual Wireless Mics',
    modelCode: '單次租賃／月租方案',
    referencePrice: 2400,
    priceNoteZh: '單次活動日租參考起價（另有月租／企業約）',
    priceNoteEn: 'Starting daily event rental ref. (monthly/corp plans available)',
    highlightsZh: 'Digital City 門市取還檢查 · 適合社區銀髮團康、街頭演出、校園活動',
    highlightsEn: 'Store pickup & QC check · Ideal for community senior events & buskers',
    advisorTipZh: '不必一次花上萬元買音響，需要辦活動再到門市預約取還與押金檢查即可。',
    advisorTipEn: 'Rent only when needed with Digital City pickup, testing, and clear deposit rules.',
    smartProtocol: 'Rental / Pro AV',
    subsidyEligible: false,
    seniorFriendly: true,
    recommendedPackage: 'ent',
    imageUrl: lightingAudioImg,
    elifeSearchKeyword: '行動音響 無線麥克風',
  },
];

export function getBrandPartners(lang: AppLang) {
  return BRAND_PARTNERS.map((b) => ({
    ...b,
    tagline: lang === 'en' ? b.taglineEn : b.taglineZh,
  }));
}

export function getCatalogCategories(lang: AppLang) {
  return CATALOG_CATEGORIES.map((c) => ({
    id: c.id,
    label: lang === 'en' ? c.labelEn : c.labelZh,
  }));
}

export function getPriceTiers(lang: AppLang) {
  return PRICE_TIERS.map((p) => ({
    id: p.id,
    label: lang === 'en' ? p.labelEn : p.labelZh,
  }));
}
