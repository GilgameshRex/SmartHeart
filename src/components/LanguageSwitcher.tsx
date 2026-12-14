import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Language selection' : '語言切換'}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#182632] border border-slate-700/80 shrink-0"
    >
      <Globe className="w-4 h-4 text-[#5EEAD4] shrink-0" />
      <button
        type="button"
        onClick={() => setLang('zh')}
        aria-pressed={lang === 'zh'}
        className={`btn-float px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
          lang === 'zh'
            ? 'bg-[#0F766E] text-white'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        繁中
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`btn-float px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
          lang === 'en'
            ? 'bg-[#0F766E] text-white'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}
