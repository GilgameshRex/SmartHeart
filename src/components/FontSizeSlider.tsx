import { useLanguage } from '../contexts/LanguageContext';

interface FontSizeSliderProps {
  fontSize: number;
  onChangeFontSize: (next: number) => void;
  min?: number;
  max?: number;
}

export default function FontSizeSlider({
  fontSize,
  onChangeFontSize,
  min = 14,
  max = 22,
}: FontSizeSliderProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const scaleLabel = isEn
    ? fontSize <= 15
      ? 'Compact'
      : fontSize === 16
      ? 'Standard'
      : fontSize <= 18
      ? 'Comfort'
      : fontSize <= 20
      ? 'Senior Large'
      : 'Extra Large'
    : fontSize <= 15
    ? '精巧'
    : fontSize === 16
    ? '標準'
    : fontSize <= 18
    ? '舒適放大'
    : fontSize <= 20
    ? '樂齡大字'
    : '特大清晰';

  return (
    <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-2 rounded-lg bg-[#182632] border border-slate-700/80">
      <span className="text-xs sm:text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0">
        {isEn ? 'Text Size' : '字體大小'}
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeFontSize(Math.max(min, fontSize - 1))}
          disabled={fontSize <= min}
          aria-label={isEn ? 'Decrease font size' : '縮小字體'}
          className="btn-float w-8 h-8 inline-flex items-center justify-center rounded-md bg-[#0F1922] border border-slate-700 text-xs font-bold text-slate-100 hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer shrink-0"
        >
          A-
        </button>

        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={fontSize}
          onChange={(e) => onChangeFontSize(Number(e.target.value))}
          aria-label={isEn ? 'Adjust global text size' : '調整全站字體大小'}
          className="w-28 sm:w-36 smart-slider cursor-pointer"
        />

        <button
          type="button"
          onClick={() => onChangeFontSize(Math.min(max, fontSize + 1))}
          disabled={fontSize >= max}
          aria-label={isEn ? 'Increase font size' : '放大字體'}
          className="btn-float w-8 h-8 inline-flex items-center justify-center rounded-md bg-[#0F1922] border border-slate-700 text-sm font-bold text-slate-100 hover:border-[#2DD4BF] disabled:opacity-40 cursor-pointer shrink-0"
        >
          A+
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
        <span className="font-mono-num font-bold text-[#5EEAD4] tabular-nums">{fontSize}px</span>
        <span className="text-slate-500">·</span>
        <span className="font-medium text-slate-200">{scaleLabel}</span>
        {fontSize !== 16 && (
          <button
            type="button"
            onClick={() => onChangeFontSize(16)}
            className="btn-float ml-1 px-2 py-0.5 text-xs font-medium text-slate-200 bg-[#0F1922] border border-slate-700 rounded hover:border-[#2DD4BF] cursor-pointer"
          >
            {isEn ? 'Reset' : '重設'}
          </button>
        )}
      </div>
    </div>
  );
}
