import { ArrowRight, Mic, RotateCcw, Send, Square, Volume2, X } from 'lucide-react';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageItems, PageId } from '../data/smartHeartData';
import { querySiteKnowledge } from '../utils/siteKnowledgeSearch';
import { speakText } from '../utils/speech';

interface ElifeRobotAssistantProps {
  activePage: PageId;
  seniorMode: boolean;
  onNavigate: (page: PageId) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedPage?: PageId | 'none';
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionResultItem> & { isFinal?: boolean }>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const QUICK_QUESTIONS_BY_LANG = {
  zh: [
    '全屋智慧家電連網怎麼計費？',
    '到府場勘 $800 要怎麼折抵？',
    '有哪些適合長輩的節能家電？',
    'Home++ 智慧照明服務包含什麼？',
  ],
  en: [
    'How is smart device pairing priced?',
    'How can the NT$800 survey fee be waived?',
    'Which appliances are senior-friendly & eco?',
    'What does Home++ smart lighting cover?',
  ],
};

function getWelcomeText(isEn: boolean) {
  return isEn
    ? 'Hi! I am Xiao-Quan AI, your SmartPlanner robot helper. Type or tap the microphone to ask me anything about our 5-step service, pricing, Home++ lighting, rentals, or appliances!'
    : '您好！我是 SmartPlanner 的可愛小幫手「小全 AI」！您可以打字或點擊輸入框旁的麥克風語音提問，不論是五步流程、連網設定費用、$800 場勘折抵、Home++ 智慧照明、電器租賃或品牌推薦，我都可以幫忙解答喔！';
}

function ElifeRobotMascot({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Warm amber signal antenna */}
      <line x1="32" y1="7" x2="32" y2="15" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="6" r="4" fill="#FBBF24" />

      {/* Teal earpods (ELife headset) */}
      <rect x="7" y="23" width="7" height="14" rx="3.5" fill="#0F766E" stroke="#5EEAD4" strokeWidth="1.5" />
      <rect x="50" y="23" width="7" height="14" rx="3.5" fill="#0F766E" stroke="#5EEAD4" strokeWidth="1.5" />

      {/* Friendly rounded robot head */}
      <rect
        x="12"
        y="14"
        width="40"
        height="30"
        rx="12"
        fill="#F8FAFC"
        stroke="#2DD4BF"
        strokeWidth="2"
      />

      {/* Screen visor */}
      <rect x="17" y="20" width="30" height="18" rx="7" fill="#0F172A" />

      {/* Happy expressive eyes */}
      <path
        d="M22.5 28.5C23.5 26 26.5 26 27.5 28.5"
        stroke="#5EEAD4"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M36.5 28.5C37.5 26 40.5 26 41.5 28.5"
        stroke="#5EEAD4"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Rosy warm cheeks & tiny smile */}
      <circle cx="22.5" cy="32.5" r="1.8" fill="#FBBF24" fillOpacity="0.85" />
      <circle cx="41.5" cy="32.5" r="1.8" fill="#FBBF24" fillOpacity="0.85" />
      <path
        d="M28.5 33C30 34.8 34 34.8 35.5 33"
        stroke="#F8FAFC"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Compact caring body with ELife heart emblem */}
      <path
        d="M19 46C19 44.3 20.3 43 22 43H42C43.7 43 45 44.3 45 46V53C45 55.8 42.8 58 40 58H24C21.2 58 19 55.8 19 53V46Z"
        fill="#0F766E"
        stroke="#5EEAD4"
        strokeWidth="1.8"
      />
      <path
        d="M32 54.2C32 54.2 27.2 51.4 27.2 48.5C27.2 47.1 28.3 46 29.7 46C30.7 46 31.5 46.6 32 47.4C32.5 46.6 33.3 46 34.3 46C35.7 46 36.8 47.1 36.8 48.5C36.8 51.4 32 54.2 32 54.2Z"
        fill="#FBBF24"
      />
    </svg>
  );
}

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim().replace(/\/$/, '') || '';

function isLikelyStaticHost(): boolean {
  if (API_BASE || typeof window === 'undefined') return false;
  return (
    window.location.hostname.endsWith('.github.io') ||
    window.location.protocol === 'file:'
  );
}

class StaticHostUnsupportedError extends Error {
  constructor() {
    super('STATIC_HOST_UNSUPPORTED');
    this.name = 'StaticHostUnsupportedError';
  }
}

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed reading audio recording'));
    reader.readAsDataURL(blob);
  });
}

function extractHtmlTitle(html: string): string {
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match ? match[1].trim().slice(0, 50) : '';
}

async function postJsonWithRetry<T extends { message?: string }>(
  endpointPath: string,
  payload: unknown,
  isEn: boolean
): Promise<T> {
  const url = `${API_BASE}${endpointPath}`;
  const retryDelays = [1000, 2000];
  const maxAttempts = retryDelays.length + 1;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const response = await fetch(url, {
      method: 'POST',
      credentials: API_BASE ? 'omit' : 'same-origin',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const rawText = await response.text();
    const trimmed = rawText.trim();
    const contentType = response.headers.get('content-type') ?? '';
    const looksLikeHtml = trimmed.startsWith('<') || contentType.includes('text/html');

    // Static hosting (e.g. GitHub Pages nginx returning 405 Not Allowed, or SPA static HTML 404)
    if (
      !API_BASE &&
      (response.status === 405 || (response.status === 404 && looksLikeHtml))
    ) {
      throw new StaticHostUnsupportedError();
    }

    if (looksLikeHtml || response.status === 502 || response.status === 503 || response.status === 504) {
      const isCookieCheck =
        response.url.includes('__cookie_check') ||
        response.url.includes('applet-auth-bridge') ||
        trimmed.includes('Cookie check') ||
        trimmed.includes('requestStorageAccess');

      if (isCookieCheck) {
        throw new Error(
          isEn
            ? 'Your browser blocked preview iframe cookies needed for AI calls. Please click "Open in New Tab" at the top-right of the preview (or allow cookies) and try again.'
            : '瀏覽器目前封鎖了預覽視窗的驗證 Cookie，導致無法呼叫小全 AI。請點擊預覽右上角「在新分頁開啟」，或允許瀏覽器 Cookie 後再提問即可！'
        );
      }

      if (attempt < maxAttempts - 1) {
        await new Promise((resolve) => window.setTimeout(resolve, retryDelays[attempt]));
        continue;
      }

      const htmlTitle = extractHtmlTitle(trimmed);
      const diag = htmlTitle ? `HTTP ${response.status} · ${htmlTitle}` : `HTTP ${response.status}`;

      throw new Error(
        isEn
          ? `Xiao-Quan AI could not reach the backend API (${diag}). Please wait a few seconds and retry.`
          : `小全 AI 暫時無法連線至後端服務（${diag}），請稍候幾秒後再試一次。`
      );
    }

    let parsed: T;
    try {
      parsed = JSON.parse(trimmed || '{}') as T;
    } catch {
      throw new Error(
        isEn
          ? `Received an unexpected response format (HTTP ${response.status}). Please try again.`
          : `伺服器回傳格式異常（HTTP ${response.status}），請稍後再試一次。`
      );
    }

    if (!response.ok) {
      throw new Error(
        parsed.message ||
          (isEn ? 'Unable to complete your request right now.' : '目前無法完成請求，請稍後再試。')
      );
    }

    return parsed;
  }

  throw new Error(isEn ? 'Request timed out. Please retry.' : '連線逾時，請再試一次。');
}

export default function ElifeRobotAssistant({
  activePage,
  seniorMode,
  onNavigate,
}: ElifeRobotAssistantProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const pageItems = getPageItems(lang);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [voiceState, setVoiceState] = useState<'idle' | 'recording' | 'transcribing'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [assistantMode, setAssistantMode] = useState<'auto' | 'static-knowledge'>(() =>
    isLikelyStaticHost() ? 'static-knowledge' : 'auto'
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      text: getWelcomeText(isEn),
      suggestedPage: 'none',
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const baseInputBeforeVoiceRef = useRef<string>('');

  // Sync default greeting if conversation only contains the initial welcome message
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            id: 'welcome',
            role: 'assistant',
            text: getWelcomeText(isEn),
            suggestedPage: 'none',
          },
        ];
      }
      return prev;
    });
  }, [isEn]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isLoading]);

  const stopMediaTracks = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  const stopActiveVoiceCapture = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        recognitionRef.current.abort();
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      stopMediaTracks();
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const startMediaRecorderFallback = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setVoiceState('idle');
      setErrorMsg(
        isEn
          ? 'This browser does not support voice recording. Please type your question.'
          : '目前瀏覽器不支援語音錄音，請直接以文字輸入提問。'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
      const chosenMime = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t));
      const recorder = chosenMime
        ? new MediaRecorder(stream, { mimeType: chosenMime })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stopMediaTracks();
        const chunks = audioChunksRef.current;
        audioChunksRef.current = [];
        mediaRecorderRef.current = null;

        if (chunks.length === 0) {
          setVoiceState('idle');
          return;
        }

        const audioBlob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        setVoiceState('transcribing');

        try {
          const audioBase64 = await blobToBase64(audioBlob);
          const data = await postJsonWithRetry<{ text?: string; message?: string }>(
            '/api/transcribe',
            {
              audioBase64,
              mimeType: audioBlob.type || 'audio/webm',
              lang,
            },
            isEn
          );
          const transcript = (data.text ?? '').trim();
          if (transcript) {
            const prefix = baseInputBeforeVoiceRef.current.trim();
            setInput(prefix ? `${prefix} ${transcript}` : transcript);
          } else {
            setErrorMsg(
              isEn
                ? 'No clear speech detected. Please speak closer to the microphone.'
                : '未偵測到清晰的說話內容，請靠近麥克風再試一次。'
            );
          }
        } catch (err: unknown) {
          if (err instanceof StaticHostUnsupportedError) {
            setAssistantMode('static-knowledge');
            setErrorMsg(
              isEn
                ? 'Voice input on this static site uses your browser speech engine, which is unavailable here. Please use Chrome, Edge, or Safari, or type your question.'
                : '靜態網頁版的語音輸入需使用瀏覽器內建語音辨識，目前瀏覽器不支援；建議改用 Chrome、Edge 或 Safari，或直接輸入文字提問。'
            );
          } else {
            setErrorMsg(
              err instanceof Error
                ? err.message
                : isEn
                ? 'Voice transcription failed.'
                : '語音辨識發生錯誤，請改用文字輸入。'
            );
          }
        } finally {
          setVoiceState('idle');
        }
      };

      recorder.start();
      setVoiceState('recording');
    } catch {
      stopMediaTracks();
      setVoiceState('idle');
      setErrorMsg(
        isEn
          ? 'Microphone access was denied. Please allow microphone permission in your browser.'
          : '無法存取麥克風，請確認瀏覽器已允許麥克風權限。'
      );
    }
  };

  const handleToggleVoiceInput = () => {
    if (isLoading || voiceState === 'transcribing') return;

    if (voiceState === 'recording') {
      stopActiveVoiceCapture();
      return;
    }

    setErrorMsg('');
    baseInputBeforeVoiceRef.current = input;

    const RecognitionCtor = getSpeechRecognitionCtor();
    const isStaticMode = assistantMode === 'static-knowledge' || isLikelyStaticHost();

    if (!RecognitionCtor) {
      if (isStaticMode) {
        setErrorMsg(
          isEn
            ? 'Voice input on this static site uses your browser speech engine, which is unavailable in this browser. Please use Chrome, Edge, or Safari, or type your question.'
            : '靜態網頁版的語音輸入需使用瀏覽器內建語音辨識，目前瀏覽器不支援；建議改用 Chrome、Edge 或 Safari，或直接輸入文字提問。'
        );
        return;
      }
      void startMediaRecorderFallback();
      return;
    }

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = isEn ? 'en-US' : 'zh-TW';
      recognition.continuous = false;
      recognition.interimResults = true;

      let receivedTranscript = false;
      let fellBackToRecorder = false;

      recognition.onresult = (event) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i += 1) {
          combined += event.results[i][0]?.transcript ?? '';
        }
        const cleaned = combined.trim();
        if (cleaned) {
          receivedTranscript = true;
          const prefix = baseInputBeforeVoiceRef.current.trim();
          setInput(prefix ? `${prefix} ${cleaned}` : cleaned);
        }
      };

      recognition.onerror = (event) => {
        recognitionRef.current = null;
        if (
          !receivedTranscript &&
          (event.error === 'network' || event.error === 'service-not-allowed')
        ) {
          if (isStaticMode) {
            setVoiceState('idle');
            setErrorMsg(
              isEn
                ? 'Browser speech recognition service is unavailable right now. Please try again or type your question.'
                : '瀏覽器語音辨識服務暫時無法使用，請再試一次或改用文字輸入。'
            );
            return;
          }
          fellBackToRecorder = true;
          void startMediaRecorderFallback();
          return;
        }
        setVoiceState('idle');
        if (event.error === 'not-allowed') {
          setErrorMsg(
            isEn
              ? 'Microphone access was denied. Please allow microphone permission in your browser.'
              : '無法存取麥克風，請確認瀏覽器已允許麥克風權限。'
          );
        } else if (event.error === 'no-speech') {
          setErrorMsg(
            isEn
              ? 'No speech was detected. Please try tapping the microphone again.'
              : '沒有偵測到聲音，請再點一次麥克風並靠近說話。'
          );
        } else if (event.error !== 'aborted') {
          setErrorMsg(
            isEn
              ? 'Voice input was interrupted. You can retry or type your question.'
              : '語音輸入已中斷，請再試一次或改用文字輸入。'
          );
        }
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        if (!fellBackToRecorder) {
          setVoiceState('idle');
        }
      };

      recognitionRef.current = recognition;
      setVoiceState('recording');
      recognition.start();
    } catch {
      recognitionRef.current = null;
      if (isStaticMode) {
        setVoiceState('idle');
        setErrorMsg(
          isEn
            ? 'Could not start browser voice input. Please type your question.'
            : '無法啟動瀏覽器語音輸入，請直接以文字輸入提問。'
        );
        return;
      }
      void startMediaRecorderFallback();
    }
  };

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    if (voiceState === 'recording') {
      stopActiveVoiceCapture();
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setErrorMsg('');
    setIsLoading(true);

    if (assistantMode === 'static-knowledge') {
      const localAnswer = querySiteKnowledge(trimmed, lang, historyPayload);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: localAnswer.reply,
        suggestedPage: localAnswer.suggestedPage,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsLoading(false);
      return;
    }

    try {
      const data = await postJsonWithRetry<{
        reply?: string;
        suggestedPage?: PageId | 'none';
        message?: string;
      }>(
        '/api/assistant',
        {
          message: trimmed,
          lang,
          activePage,
          history: historyPayload,
        },
        isEn
      );

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text:
          data.reply ||
          (isEn
            ? 'Here is what I found for you on SmartPlanner.'
            : '以上是為您整理的網站資訊。'),
        suggestedPage: data.suggestedPage ?? 'none',
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      if (err instanceof StaticHostUnsupportedError) {
        setAssistantMode('static-knowledge');
        const localAnswer = querySiteKnowledge(trimmed, lang, historyPayload);
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          text: localAnswer.reply,
          suggestedPage: localAnswer.suggestedPage,
        };
        setMessages((prev) => [...prev, botMsg]);
        return;
      }

      const msg =
        err instanceof Error
          ? err.message
          : isEn
          ? 'Network error contacting the assistant.'
          : '連線發生異常，請稍後再試。';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleResetChat = () => {
    setErrorMsg('');
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: getWelcomeText(isEn),
        suggestedPage: 'none',
      },
    ]);
  };

  const quickQuestions = QUICK_QUESTIONS_BY_LANG[lang];
  const msgTextSize = seniorMode ? 'text-base' : 'text-sm';

  return (
    <>
      {/* Expandable Bottom-Left Chat Window */}
      {isOpen && (
        <aside
          aria-label={isEn ? 'Xiao-Quan AI Assistant' : '小全 AI 對話視窗'}
          className="fixed bottom-20 left-4 sm:bottom-24 sm:left-5 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[72vh] rounded-2xl bg-[#0D1822] border border-slate-700 shadow-2xl flex flex-col overflow-hidden text-slate-100"
        >
          {/* Robot Panel Header */}
          <div className="px-4 py-3 bg-[#10232C] border-b border-slate-700/80 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <ElifeRobotMascot className="w-9 h-9 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {isEn ? 'Xiao-Quan AI' : '小全 AI'}
                </p>
                <p className="text-xs text-[#5EEAD4] truncate">
                  {assistantMode === 'static-knowledge'
                    ? isEn
                      ? 'Site Knowledge Search (Static Mode)'
                      : '站內知識庫問答模式（靜態網站版）'
                    : isEn
                    ? 'Site Knowledge Q&A Helper'
                    : '網站內容問答小幫手'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title={isEn ? 'Clear conversation' : '重新開始對話'}
                aria-label={isEn ? 'Clear conversation' : '重新開始對話'}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title={isEn ? 'Close assistant' : '收合小全 AI'}
                aria-label={isEn ? 'Close assistant' : '收合小全 AI'}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#0B141D]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const targetPageMeta =
                !isUser && msg.suggestedPage && msg.suggestedPage !== 'none'
                  ? pageItems.find((p) => p.id === msg.suggestedPage)
                  : undefined;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${msgTextSize} ${
                      isUser
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#162432] border border-slate-700/80 text-slate-100'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {!isUser && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakText(msg.text, lang)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#13202D] border border-slate-700 text-xs text-[#5EEAD4] hover:border-[#2DD4BF] cursor-pointer"
                      >
                        <Volume2 className="w-3 h-3" />
                        {isEn ? 'Listen' : '語音朗讀'}
                      </button>

                      {targetPageMeta && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate(targetPageMeta.id);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F766E]/25 border border-[#2DD4BF]/50 text-xs font-semibold text-[#5EEAD4] hover:bg-[#0F766E]/40 cursor-pointer"
                        >
                          {isEn ? `Go to ${targetPageMeta.label}` : `前往：${targetPageMeta.label}`}
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-xl px-3.5 py-2.5 bg-[#162432] border border-slate-700/80 text-xs sm:text-sm text-[#5EEAD4]">
                  {isEn
                    ? 'Xiao-Quan AI is looking up site info...'
                    : '小全 AI 正在為您查詢網站資料...'}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl p-3 bg-red-950/60 border border-red-800/70 text-xs sm:text-sm text-red-200 leading-relaxed"
              >
                {errorMsg}
              </div>
            )}

            {/* Quick Suggested Prompts */}
            {messages.length <= 2 && !isLoading && (
              <div className="pt-2 border-t border-slate-800/80 space-y-2">
                <p className="text-xs font-semibold text-slate-400">
                  {isEn ? 'Quick Questions:' : '您可以這樣問我：'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="btn-float text-left px-2.5 py-1.5 rounded-lg bg-[#142230] border border-slate-700 hover:border-[#2DD4BF] text-xs text-slate-200 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Voice Recording / Transcribing Status Hint */}
          {voiceState !== 'idle' && (
            <div className="px-3.5 py-2 bg-[#122630] border-t border-[#2DD4BF]/40 flex items-center justify-between gap-2 text-xs font-medium text-[#5EEAD4]">
              <span>
                {voiceState === 'recording'
                  ? isEn
                    ? 'Listening... speak your question, then tap Stop when done.'
                    : '正在聆聽語音中…請直接說出問題，說完再點一次停止按鈕。'
                  : isEn
                  ? 'Converting your voice into text...'
                  : '正在將語音轉換為文字...'}
              </span>
              {voiceState === 'recording' && (
                <button
                  type="button"
                  onClick={handleToggleVoiceInput}
                  className="px-2 py-0.5 rounded bg-red-900/70 border border-red-400/60 text-red-100 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEn ? 'Stop' : '停止'}
                </button>
              )}
            </div>
          )}

          {/* Input Bar with Voice Input Button */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#101C26] border-t border-slate-700/80 flex items-center gap-2 shrink-0"
          >
            <label htmlFor="robot-assistant-input" className="sr-only">
              {isEn ? 'Ask Xiao-Quan AI a question' : '向小全 AI 提問'}
            </label>
            <input
              id="robot-assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading || voiceState === 'transcribing'}
              placeholder={
                isEn
                  ? 'Type or tap mic to ask...'
                  : '輸入文字或點右側麥克風語音提問...'
              }
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#081018] border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#5EEAD4] disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleToggleVoiceInput}
              disabled={isLoading || voiceState === 'transcribing'}
              aria-pressed={voiceState === 'recording'}
              aria-label={
                voiceState === 'recording'
                  ? isEn
                    ? 'Stop voice input'
                    : '停止語音輸入'
                  : isEn
                  ? 'Start voice input'
                  : '開始語音輸入'
              }
              title={
                voiceState === 'recording'
                  ? isEn
                    ? 'Stop recording'
                    : '停止語音錄音'
                  : isEn
                  ? 'Voice input'
                  : '語音輸入問題'
              }
              className={`btn-float inline-flex items-center justify-center px-3 py-2 rounded-lg border shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                voiceState === 'recording'
                  ? 'bg-red-900/80 border-red-400 text-red-100'
                  : 'bg-[#162432] border-slate-700 hover:border-[#2DD4BF] text-[#5EEAD4]'
              }`}
            >
              {voiceState === 'recording' ? (
                <Square className="w-4 h-4 fill-current" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
            <button
              type="submit"
              disabled={isLoading || voiceState === 'transcribing' || !input.trim()}
              aria-label={isEn ? 'Send question' : '送出問題'}
              className="btn-float inline-flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white disabled:opacity-45 disabled:cursor-not-allowed shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}

      {/* Compact Floating Bottom-Left Cute Robot Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? isEn
              ? 'Close Xiao-Quan AI'
              : '關閉小全 AI'
            : isEn
            ? 'Open Xiao-Quan AI'
            : '開啟小全 AI'
        }
        className="btn-float fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 h-14 px-3.5 rounded-2xl bg-[#0D1822]/95 border border-[#2DD4BF]/60 hover:border-[#5EEAD4] shadow-2xl inline-flex items-center gap-2.5 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EEAD4]"
      >
        <ElifeRobotMascot className="w-9 h-9 shrink-0" />
        <span className="text-sm font-bold tracking-tight whitespace-nowrap shrink-0">
          {isOpen
            ? isEn
              ? 'Close Xiao-Quan AI'
              : '收合小全 AI'
            : isEn
            ? 'Xiao-Quan AI'
            : '小全 AI'}
        </span>
      </button>
    </>
  );
}
