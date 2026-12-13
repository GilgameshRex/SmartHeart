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
  const scaleLabel =
    fontSize <= 15
      ? '精巧'
      : fontSize === 16
      ? '標準'
      : fontSize <= 18
      ? '舒適放大'
      : fontSize <= 20
      ? '樂齡大字'
      : '特大清晰';

  return (
    <div className="inline-flex flex-wrap items-center gap-3 px-3.5 py-2 rounded-lg bg-slate-100/90 border border-slate-200/90">
      <span className="text-xs sm:text-sm font-semibold text-[#0F2936] whitespace-nowrap shrink-0">
        字體大小
      </span>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeFontSize(Math.max(min, fontSize - 1))}
          disabled={fontSize <= min}
          aria-label="縮小字體"
          className="btn-float w-8 h-8 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-xs font-bold text-[#0F2936] hover:border-[#0D7377] disabled:opacity-40 cursor-pointer shrink-0"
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
          aria-label="調整全站字體大小"
          className="w-28 sm:w-36 smart-slider cursor-pointer"
        />

        <button
          type="button"
          onClick={() => onChangeFontSize(Math.min(max, fontSize + 1))}
          disabled={fontSize >= max}
          aria-label="放大字體"
          className="btn-float w-8 h-8 inline-flex items-center justify-center rounded-md bg-white border border-slate-200 text-sm font-bold text-[#0F2936] hover:border-[#0D7377] disabled:opacity-40 cursor-pointer shrink-0"
        >
          A+
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
        <span className="font-mono-num font-bold text-[#0D7377] tabular-nums">{fontSize}px</span>
        <span className="text-slate-500">·</span>
        <span className="font-medium text-slate-700">{scaleLabel}</span>
        {fontSize !== 16 && (
          <button
            type="button"
            onClick={() => onChangeFontSize(16)}
            className="btn-float ml-1 px-2 py-0.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded hover:text-[#0F2936] cursor-pointer"
          >
            重設
          </button>
        )}
      </div>
    </div>
  );
}
