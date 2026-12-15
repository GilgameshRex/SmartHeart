import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const SMARTPLANNER_KNOWLEDGE_BASE = `
[Brand & Positioning]
- Platform: 全國電子 (ELife) SmartPlanner 智慧生活顧問平台（提案團隊：尋夢家顧問企業社）。
- Core Spirit: 「科技有智慧，服務有溫度，生活更揪感心」／「讓科技更簡單，讓服務更有溫度」。
- Target Users: Primary: 65 歲以上銀髮族；Secondary: 年輕上班族、一般家庭、替長輩規劃的子女與活動租賃客戶。
- Accessibility: 頁面支援 14px–22px 全域字體大小調整（>=18px 啟動高對比大字體模式）、繁中/英文雙語切換與瀏覽器語音朗讀導覽。

[Pages in This Website]
1. home (首頁): 品牌精神、Smart Living Lab 互動居家情境預覽（長輩照護、節能舒適、居家娛樂）、四欄核心計價摘要。
2. journey (五步旅程):
   - Step 01 線上精準問診：約 3 分鐘居家情境測驗，取得生活型態代碼與門市預約；不熟悉數位工具者可透過門市或電話協助。
   - Step 02 門市情境體驗：初期於 3 間 Digital City 門市導入「1 台可移動 AI 機器人 + 4 台智慧型儀表板（電視、冰箱、洗衣機、冷氣區）」= 5 個自助接觸點；採用單一多語言 AI 模型 + 企業 RAG 知識庫。三級智慧分流：AI 設備處理標準化問題 -> 自動生成 AI 對話摘要轉介門市真人顧問 -> 高難度技術問題由區域共享技術顧問遠端支援（四大輔助機制：AI對話摘要、智慧排隊分流、區域遠端支援、知識庫持續優化）。
   - Step 03 到府精準量測：工程專員與合作照明設計師確認空間、Wi-Fi、電力配置及相容性。
   - Step 04 一站式連網安裝：完成智慧家電連網、語音助理與情境自動化（跨品牌整合以支援 Matter 或相容技術為限）。
   - Step 05 售後暖心教學與健檢：大字體操作指南、語音指令、安裝後第 7 天及第 30 天使用關懷、提供免消費的回收家電服務。
3. quiz (生活測驗): 5 題生活評估（房型、家庭成員、科技熟悉度、預算、優先情境），即時生成生活型態代碼（如 SC-ELDER-65+、ECO-HOME-SMART 等）、補助指引，並可一鍵預約 Digital City 門市（台北大安、新北板橋、台中公益、高雄博愛 Digital City 概念門市）取得預約代碼。
4. planner (互動體驗): 模擬門市 Copilot 4 步導引：
   - Step 1 房型與成員；Step 2 選擇體驗包（銀髮照護包 / 節能省電包 / 智慧娛樂包）；Step 3 設備數量調整與情境腳本模擬（含語音示範與平面連動圖）；Step 4 一鍵試算總報價單並可複製文字報價單。
5. pricing (計費試算):
   - 階段一（免費問診 + 到府評估）：線上與門市初步諮詢 NT$0；到府診斷評估 NT$800，後續購買符合條件商品或設定服務滿 NT$2,500 可全額折抵 $800；附政府節能家電補助、貨物稅退稅與高齡照護資源引導（實際資格依主管機關規定辦理）。
   - 階段二（智慧家電連網設定）：基礎 NT$1,200（含 5 台設備），每增加 1 台 +NT$200，單次標準服務上限 15 台，最高收費 NT$3,200。
   - 階段三（兩大商業模式）：
     * 方案一 Home++ 全屋智慧照明整合服務：與專業照明廠商、室內設計業者簽約合作，共同場勘、統一報價、施工驗收與售後協調（降低私下交易風險）。包含三大類：銀髮安心照明（起夜感應柔光、防跌夜燈）、全屋智慧照明（多區聯動與生理節律調光）、客製情境照明（劇院與聚會氛圍）。
     * 方案二 門市電器租賃服務：活動影音設備（行動音響、無線麥克風、混音器等），提供單次日租、月租方案與企業年度合約；數位預約、門市取還與押金檢查機制，服務街頭藝人、公園表演、校園活動、社區組織與銀髮團康（大型演唱會音控舞台工程由合作廠商執行）。
6. catalog (品牌商品): 展示 10 大全國電子常見合作品牌（Panasonic、HITACHI 日立、DAIKIN 大金、LG、Samsung、SONY、Philips、Dyson、CHIMEI 奇美、MIPRO）與 13 款代表性家電/租賃品項（NT$ 2,400 ～ NT$ 54,900 參考價位），支援關鍵字搜尋、品牌篩選、產品類型篩選、三段價格區間篩選、銀髮友善／節能補助篩選，以及連結全國電子官方線上購物網站 (https://www.elifemall.com.tw)。

[PoC Pilot Budget & KPI Targets (3 Digital City Stores, 3 Months)]
- Total preliminary PoC budget: 563.42 萬元（包含可移動式 AI 機器人 3 台 60萬、智慧型儀表板 12 台 36萬、顧問平板 6 台 9萬、網路及周邊 6萬、安裝配置 9萬、中央 AI 及數位系統建置 250萬、人力訓練維護 95.4萬、初步影音租賃設備 28.8萬、區域共享工程專員 3 個月 18萬、10% 風險預備金 51.22萬；均為規劃階段假設性估算）。
- Target KPIs (試營運目標，非已達成成果): CSAT ≥ 90%、銀髮友善工具滿意度 ≥ 88%、顧問預約履約率 ≥ 92%、AI 自助服務完成率 ≥ 60%、門市來客數 +10%、人員訓練認證率 ≥ 70%。
`;

const VALID_SUGGESTED_PAGES = new Set([
  'none',
  'home',
  'journey',
  'quiz',
  'planner',
  'pricing',
  'catalog',
]);

interface ChatHistoryTurn {
  role: 'user' | 'assistant';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.use('/api', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/assistant', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'MISSING_API_KEY',
        message:
          '伺服器尚未設定 GEMINI_API_KEY，請於 AI Studio 的 Settings > Secrets 面板確認金鑰設定。',
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      lang?: unknown;
      activePage?: unknown;
      history?: unknown;
    };

    const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const lang = body.lang === 'en' ? 'en' : 'zh';
    const activePage = typeof body.activePage === 'string' ? body.activePage : 'home';

    if (!userMessage) {
      res.status(400).json({
        error: 'EMPTY_MESSAGE',
        message: lang === 'en' ? 'Please enter a question.' : '請輸入您想詢問的問題。',
      });
      return;
    }

    if (userMessage.length > 800) {
      res.status(400).json({
        error: 'MESSAGE_TOO_LONG',
        message:
          lang === 'en'
            ? 'Please keep your question under 800 characters.'
            : '問題字數請維持在 800 字以內。',
      });
      return;
    }

    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const safeHistory: ChatHistoryTurn[] = rawHistory
      .slice(-6)
      .filter(
        (item): item is ChatHistoryTurn =>
          typeof item === 'object' &&
          item !== null &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.text === 'string' &&
          item.text.trim().length > 0
      );

    const historyText =
      safeHistory.length > 0
        ? safeHistory
            .map((h) => `${h.role === 'user' ? 'User' : 'Robot'}: ${h.text.slice(0, 400)}`)
            .join('\n')
        : 'None';

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction =
        lang === 'en'
          ? `You are "Xiao-Quan AI" (小全 AI), a warm, cute, helpful SmartPlanner AI service robot living in the bottom-left corner of the website.
Answer user questions strictly grounded in the SmartPlanner knowledge base below.
Be friendly, concise, plain-spoken (easy for seniors 65+ and families to read, max ~140 words), and respond in English.
Never fabricate unverified discounts, prices, or live store stock beyond what is in the knowledge base; remind users that official subsidies follow government rules and live store SKUs can be checked on elifemall.com.tw.
Also pick the single most helpful website page ID ("suggestedPage") for the user to visit next, or "none" if not needed.

[Website Knowledge Base]
${SMARTPLANNER_KNOWLEDGE_BASE}`
          : `你是「小全 AI」，SmartPlanner 智慧生活顧問平台左下角的可愛客服小機器人。
請嚴格根據下方網站知識庫回答使用者的問題，語氣親切溫暖、用詞淺白易懂（讓 65 歲以上長輩也能輕鬆看懂，精簡在 180 字內），並以繁體中文回覆。
切勿編造知識庫中沒有的折扣、型號或保證通過的補助金額；若問到補助或試營運指標，請温和提醒「實際資格依主管機關規定／營運驗證為準」，若問到最新庫存優惠可引導參考全國電子官網或「品牌商品」頁。
同時請在 suggestedPage 欄位選出最適合引導使用者前往的網站頁面 ID（home、journey、quiz、planner、pricing、catalog 或 none）。

[網站知識庫]
${SMARTPLANNER_KNOWLEDGE_BASE}`;

      const prompt = `Current Page: ${activePage}
Recent Conversation:
${historyText}

User Question: ${userMessage}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'Friendly, plain-language answer grounded in the website knowledge base.',
              },
              suggestedPage: {
                type: Type.STRING,
                description:
                  'One of: none, home, journey, quiz, planner, pricing, catalog.',
              },
            },
            required: ['reply', 'suggestedPage'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      let parsed: { reply?: string; suggestedPage?: string } = {};
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = { reply: rawText, suggestedPage: 'none' };
      }

      const replyText =
        typeof parsed.reply === 'string' && parsed.reply.trim().length > 0
          ? parsed.reply.trim()
          : lang === 'en'
          ? 'Sorry, I could not generate a clear answer right now. Please try rephrasing your question.'
          : '不好意思，我剛剛沒有整理好回答內容，請再換個方式問我一次。';

      const suggestedPage =
        typeof parsed.suggestedPage === 'string' &&
        VALID_SUGGESTED_PAGES.has(parsed.suggestedPage)
          ? parsed.suggestedPage
          : 'none';

      res.json({
        reply: replyText,
        suggestedPage,
      });
    } catch (err: unknown) {
      console.error('Gemini API error in /api/assistant:', err);
      const message =
        err instanceof Error ? err.message : 'Unknown error calling Gemini API';
      const status = message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
        ? 403
        : message.includes('RESOURCE_EXHAUSTED')
        ? 429
        : 502;

      res.status(status).json({
        error: 'GEMINI_UPSTREAM_ERROR',
        message:
          status === 403
            ? lang === 'en'
              ? 'API key verification failed. Please check your GEMINI_API_KEY in Settings > Secrets.'
              : 'AI 金鑰驗證失敗，請於 Settings > Secrets 檢查 GEMINI_API_KEY 設定。'
            : status === 429
            ? lang === 'en'
              ? 'The AI service is temporarily busy. Please try again in a moment.'
              : '目前詢問人數較多，請稍候幾秒後再試一次。'
            : lang === 'en'
            ? 'Unable to reach the AI advisor service right now. Please try again shortly.'
            : '暫時無法連線至 AI 小幫手服務，請稍後再試。',
      });
    }
  });

  app.post('/api/transcribe', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error: 'MISSING_API_KEY',
        message:
          '伺服器尚未設定 GEMINI_API_KEY，請於 AI Studio 的 Settings > Secrets 面板確認金鑰設定。',
      });
      return;
    }

    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      lang?: unknown;
    };

    const lang = body.lang === 'en' ? 'en' : 'zh';
    const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const rawMime = typeof body.mimeType === 'string' ? body.mimeType.split(';')[0].trim() : 'audio/webm';
    const mimeType = rawMime.startsWith('audio/') ? rawMime : 'audio/webm';

    if (!audioBase64) {
      res.status(400).json({
        error: 'EMPTY_AUDIO',
        message: lang === 'en' ? 'No recorded audio received.' : '未收到有效的語音錄音資料。',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const promptText =
        lang === 'en'
          ? 'Transcribe the spoken question in this audio accurately into plain English text. Return only the transcribed words without commentary.'
          : '請將這段語音中的提問精準轉錄為繁體中文文字（若有英文專有名詞請保留）。只輸出轉錄後的文字內容，不要加上額外說明。';

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: audioBase64,
              },
            },
            { text: promptText },
          ],
        },
      });

      const transcript = (response.text ?? '').trim();
      res.json({ text: transcript });
    } catch (err: unknown) {
      console.error('Gemini transcription error in /api/transcribe:', err);
      res.status(502).json({
        error: 'TRANSCRIPTION_FAILED',
        message:
          lang === 'en'
            ? 'Could not transcribe voice recording right now. Please try typing or speaking again.'
            : '暫時無法辨識語音內容，請改用文字輸入或再試一次。',
      });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({
      error: 'API_NOT_FOUND',
      message: 'Requested API endpoint does not exist.',
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartPlanner server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start SmartPlanner server:', err);
  process.exit(1);
});
