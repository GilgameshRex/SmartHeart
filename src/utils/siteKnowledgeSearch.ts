import { AppLang } from '../contexts/LanguageContext';
import { CATALOG_PRODUCTS, CatalogProduct } from '../data/catalogData';
import {
  getExperiencePackages,
  getLightingCategories,
  getOmoSteps,
  getPocMetricsSummary,
  getRentalEquipmentItems,
  PageId,
} from '../data/smartHeartData';

export interface SiteKnowledgeAnswer {
  reply: string;
  suggestedPage: PageId | 'none';
}

interface KnowledgeTopic {
  id: string;
  keywords: string[];
  suggestedPage: PageId | 'none';
  buildReply: (lang: AppLang, query: string, historyText: string) => string;
}

function formatProductLine(p: CatalogProduct, isEn: boolean): string {
  const name = isEn ? p.nameEn : p.nameZh;
  const subsidyTag = p.subsidyEligible
    ? isEn
      ? ' · Eco Subsidy'
      : ' · 可搭補助/退稅指引'
    : '';
  return `• ${p.brand} ${name}（NT$ ${p.referencePrice.toLocaleString()}${subsidyTag}）`;
}

function buildProductRecommendationReply(lang: AppLang, query: string, historyText: string): string {
  const isEn = lang === 'en';
  const combined = `${query} ${historyText}`.toLowerCase();

  const wantsCompare = /比較|差別|差異|哪個好|差在哪|compare|difference|versus|\bvs\b/.test(
    query.toLowerCase()
  );
  const wantsSenior = /長輩|銀髮|老人|高齡|孝親|senior|elder/.test(combined);
  const wantsSubsidy = /節能|省電|補助|退稅|一級|eco|subsidy|tax|energy/.test(combined);

  // Category detection
  let matched = CATALOG_PRODUCTS.filter((item) => {
    if (wantsSenior && !item.seniorFriendly) return false;
    if (wantsSubsidy && !item.subsidyEligible) return false;
    return true;
  });

  if (/冷氣|空調|\bac\b|air cond/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'ac');
  } else if (/冰箱|fridge|refrigerator/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'fridge');
  } else if (/洗衣|洗脫烘|烘衣|washer|dryer/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'washer');
  } else if (/電視|劇院|聲霸|\btv\b|soundbar/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'tv');
  } else if (/除濕|清淨|空氣|dehumid|purifier/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'air_living');
  } else if (/燈|照明|音響|麥克風|租賃|light|speaker|rental/.test(combined)) {
    matched = CATALOG_PRODUCTS.filter((p) => p.category === 'lighting_audio');
  }

  // Brand detection if specific brand named
  const brandHits = CATALOG_PRODUCTS.filter((p) =>
    combined.includes(p.brand.toLowerCase())
  );
  if (brandHits.length > 0 && !wantsCompare) {
    matched = brandHits;
  }

  if (matched.length === 0) {
    matched = CATALOG_PRODUCTS.slice(0, 4);
  }

  const topItems = matched.slice(0, 4);

  if (wantsCompare) {
    const lines = topItems.map((p) => {
      const name = isEn ? p.nameEn : p.nameZh;
      const tip = isEn ? p.advisorTipEn : p.advisorTipZh;
      return `• ${p.brand} ${name}｜NT$ ${p.referencePrice.toLocaleString()}｜${p.smartProtocol}\n  ${tip}`;
    });
    return isEn
      ? `Here is a side-by-side comparison of matching appliances:\n${lines.join('\n')}\nYou can filter by brand, type, or price tier on the Brands & Products page!`
      : `為您比較這幾款商品的主要特色與定位：\n${lines.join('\n')}\n您可以到「品牌商品」頁面依預算與品牌再細部篩選！`;
  }

  const lines = topItems.map((p) => formatProductLine(p, isEn));
  return isEn
    ? `Here are recommended picks from our catalog:\n${lines.join('\n')}\nGovernment subsidy eligibility follows official regulations, and live store promos can be checked via the Brands & Products page.`
    : `為您精選以下符合需求的商品（參考價位）：\n${lines.join('\n')}\n註：節能補助與退稅資格依主管機關規定辦理，您可到「品牌商品」頁面依品牌、類型與預算篩選比較。`;
}

const TOPICS: KnowledgeTopic[] = [
  {
    id: 'pairing_fee',
    keywords: ['連網', '設定費', '幾台', '上限', '1200', '3200', 'pairing', 'setup fee', 'devices'],
    suggestedPage: 'pricing',
    buildReply: (lang) =>
      lang === 'en'
        ? 'Smart device pairing starts at NT$ 1,200 (covering up to 5 devices), plus NT$ 200 per additional device—capped at 15 devices / NT$ 3,200 max per standard visit. Cross-brand integration supports Matter or compatible devices.'
        : '智慧家電連網設定以 NT$ 1,200 為基礎費用（含 5 台設備），每增加 1 台加收 NT$ 200，單次標準服務上限為 15 台、最高收費 NT$ 3,200。跨品牌整合以支援 Matter 或相容技術之設備為限。',
  },
  {
    id: 'survey_waiver',
    keywords: ['場勘', '到府', '800', '折抵', '2500', '量測', 'survey', 'waive', 'on-site', 'free'],
    suggestedPage: 'pricing',
    buildReply: (lang) =>
      lang === 'en'
        ? 'Online and in-store initial consultations are free (NT$ 0). An on-site precision home survey is NT$ 800, and this NT$ 800 fee is 100% waived if your qualifying appliance or setup order reaches NT$ 2,500.'
        : '線上與門市初步諮詢皆為免費（NT$ 0）。專人到府精準場勘收費 NT$ 800，後續購買符合條件之商品或設定服務滿 NT$ 2,500，即可全額折抵這筆 $800 場勘費！',
  },
  {
    id: 'home_lighting',
    keywords: ['home++', '照明', '燈', '夜燈', '感應', '軌道燈', 'lighting', 'lamp', 'dimm'],
    suggestedPage: 'pricing',
    buildReply: (lang) => {
      const cats = getLightingCategories(lang);
      const summary = cats.map((c) => `• ${c.title}：${c.highlights[0]}`).join('\n');
      return lang === 'en'
        ? `Home++ Whole-Home Smart Lighting partners with professional lighting vendors and interior designers—offering joint on-site surveys, unified quotes, inspection, and warranty:\n${summary}`
        : `Home++ 全屋智慧照明由全國電子與專業照明廠商及室內設計師簽約合作，共同場勘並提供統一報價與施工驗收保固，包含三大類別：\n${summary}`;
    },
  },
  {
    id: 'rental_av',
    keywords: ['租賃', '租借', '出租', '音響', '麥克風', '混音', '街頭', '活動', 'rental', 'speaker', 'mic'],
    suggestedPage: 'pricing',
    buildReply: (lang) => {
      const items = getRentalEquipmentItems(lang);
      const list = items
        .map((i) => `• ${i.name}（NT$ ${i.singleDayRate.toLocaleString()}/日 · NT$ ${i.monthlyRate.toLocaleString()}/月）`)
        .join('\n');
      return lang === 'en'
        ? `Our store AV rental service offers portable PA speakers, wireless mics, and mixers with daily, monthly, and corporate plans, digital booking, and store pickup/QC:\n${list}`
        : `門市電器租賃主打活動影音設備（支援數位預約、門市取還與押金檢查），服務街頭藝人、社區銀髮團康與校園活動：\n${list}`;
    },
  },
  {
    id: 'omo_journey',
    keywords: ['五步', '步驟', '流程', 'omo', '機器人', '儀表板', '分流', '售後', '回收', 'journey', 'triage', 'copilot'],
    suggestedPage: 'journey',
    buildReply: (lang) => {
      const steps = getOmoSteps(lang);
      const list = steps.map((s) => `${s.stepNumber}. ${s.title}`).join(' → ');
      return lang === 'en'
        ? `Our OMO 5-Step Journey integrates online and Digital City stores: ${list}. Stores deploy 1 mobile AI robot + 4 zone smart dashboards (5 touchpoints) with 3-tier triage, 7/30-day follow-ups, and free old-appliance recycling.`
        : `OMO 揪感心五步顧問旅程為：${list}。初期門市配置 1 台 AI 機器人與 4 台分區智慧儀表板（5 個自助接觸點）搭配三級智慧分流，並在安裝後第 7 天及第 30 天關懷與提供免消費家電回收服務。`;
    },
  },
  {
    id: 'quiz_booking',
    keywords: ['測驗', '問診', '預約', '代碼', '門市', 'quiz', 'book', 'appointment', 'store'],
    suggestedPage: 'quiz',
    buildReply: (lang) =>
      lang === 'en'
        ? 'You can complete the 3-minute Lifestyle Quiz on the Life Quiz page to receive a personalized lifestyle code, subsidy guidance, and reserve a Digital City store advisor slot (phone/store support also available).'
        : '您可以前往「生活測驗」頁面花約 3 分鐘填寫 5 題生活評估，就能立即取得專屬生活型態代碼與補助指引，並直接預約 Digital City 門市顧問時段（不熟悉數位工具也可由電話或門市協助）。',
  },
  {
    id: 'planner_packages',
    keywords: ['體驗包', '方案', '互動體驗', '報價單', '腳本', 'smartplanner', 'package', 'quote', 'planner'],
    suggestedPage: 'planner',
    buildReply: (lang) => {
      const pkgs = getExperiencePackages(lang);
      const list = Object.values(pkgs)
        .map((p) => `• ${p.title}：${p.subtitle}`)
        .join('\n');
      return lang === 'en'
        ? `SmartPlanner offers 4-step guided configuration and instant quotes across 3 experience packages:\n${list}`
        : `SmartPlanner「互動體驗」頁提供四步驟導引配置與一鍵報價單生成，包含三大體驗包：\n${list}`;
    },
  },
  {
    id: 'poc_kpi',
    keywords: ['預算', '563', 'poc', '試營運', 'kpi', '成效', '指標', 'csat', 'budget', 'pilot', 'target'],
    suggestedPage: 'journey',
    buildReply: (lang) => {
      const poc = getPocMetricsSummary(lang);
      const kpis = poc.kpis.slice(0, 4).join('、');
      return lang === 'en'
        ? `The ${poc.scope} preliminary budget is ${poc.budgetTotal} (incl. 10% contingency). Target pilot KPIs include: ${kpis}. ${poc.disclaimer}`
        : `初期以 ${poc.scope} 為基準，初步規劃預算合計 ${poc.budgetTotal}（含 10% 風險預備金）。試營運目標包含：${kpis}（${poc.disclaimer}）。`;
    },
  },
  {
    id: 'subsidy_info',
    keywords: ['補助', '退稅', '貨物稅', '長照', '政府', 'subsidy', 'refund', 'tax'],
    suggestedPage: 'pricing',
    buildReply: (lang) =>
      lang === 'en'
        ? 'For eligible households, SmartPlanner provides guidance on government energy-saving appliance subsidies, commodity tax refunds (e.g., Tier-1 ACs, fridges, dehumidifiers), and senior care resources. Final eligibility follows official government rules.'
        : '針對符合資格的顧客，我們提供政府節能家電汰舊換新補助、貨物稅退稅（如一級能效冷氣、冰箱、除濕機）及高齡照護資源資訊引導，實際申請資格依主管機關規定辦理。',
  },
  {
    id: 'catalog_products',
    keywords: [
      '品牌', '商品', '產品', '家電', '比較', '差別', '差異', '推薦', '長輩', '銀髮',
      '節能', '冷氣', '空調', '冰箱', '洗衣機', '電視', '除濕機', '清淨機',
      'panasonic', 'daikin', '大金', 'hitachi', '日立', 'lg', 'samsung', 'sony',
      'philips', 'dyson', 'chimei', '奇美', 'mipro',
      'brand', 'product', 'compare', 'difference', 'recommend', 'senior', 'eco', 'fridge', 'washer', 'tv',
    ],
    suggestedPage: 'catalog',
    buildReply: buildProductRecommendationReply,
  },
];

export function querySiteKnowledge(
  question: string,
  lang: AppLang,
  history: { role: 'user' | 'assistant'; text: string }[]
): SiteKnowledgeAnswer {
  const qLower = question.toLowerCase();
  const historyText = history
    .slice(-4)
    .map((h) => h.text)
    .join(' ');

  // Score topics by keyword matches in current question first, then recent context if follow-up comparison
  let bestTopic: KnowledgeTopic | null = null;
  let bestScore = 0;

  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (qLower.includes(kw)) {
        score += kw.length >= 4 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  // Fallback check on recent history for follow-ups like "請詳細說明" or "差在哪"
  if (!bestTopic && historyText) {
    const hLower = historyText.toLowerCase();
    for (const topic of TOPICS) {
      let score = 0;
      for (const kw of topic.keywords) {
        if (hLower.includes(kw)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
      }
    }
  }

  if (bestTopic) {
    return {
      reply: bestTopic.buildReply(lang, question, historyText),
      suggestedPage: bestTopic.suggestedPage,
    };
  }

  return {
    reply:
      lang === 'en'
        ? 'I can help explain our 5-Step OMO Journey, NT$ 800 survey waiver, NT$ 1,200–3,200 smart device pairing fees, Home++ Smart Lighting, Store AV Rentals, and our Brands & Products catalog. Which topic would you like to check?'
        : '我可以為您說明本網站的「OMO 五步顧問旅程」、「$800 場勘折抵與連網計費（上限 15 台 / $3,200）」、「Home++ 全屋智慧照明」、「門市電器租賃」或「精選品牌家電比較」。您想先了解哪一項呢？',
    suggestedPage: 'none',
  };
}
