import { Volume2 } from 'lucide-react';
import { useState } from 'react';
import { OMO_STEPS } from '../data/smartHeartData';
import { speakTraditionalChinese } from '../utils/speech';

interface OmoJourneySectionProps {
  seniorMode: boolean;
}

export default function OmoJourneySection({ seniorMode }: OmoJourneySectionProps) {
  const [selectedId, setSelectedId] = useState<string>(OMO_STEPS[0].id);
  const currentStep = OMO_STEPS.find((s) => s.id === selectedId) ?? OMO_STEPS[0];

  const handleReadStep = () => {
    speakTraditionalChinese(
      `步驟 ${currentStep.stepNumber}，${currentStep.title}。${currentStep.summary} 顧客會進行：${currentStep.customerAction}`
    );
  };

  return (
    <section id="journey" className="py-16 lg:py-20 bg-[#102329] text-slate-100 border-b border-teal-900/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#5EEAD4] mb-2">
              OMO 揪感心顧問服務旅程
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              從線上問診到售後健檢，五步接力不中斷
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            點擊下方任一服務階段，查看顧客體驗、門市與技術顧問前台支援，以及 SmartHeart 後台系統的實際運作方式。
          </p>
        </div>

        {/* Interactive Step Selector Bar */}
        <div
          role="tablist"
          aria-label="OMO 服務藍圖步驟"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8"
        >
          {OMO_STEPS.map((step) => {
            const isSelected = step.id === currentStep.id;
            return (
              <button
                key={step.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(step.id)}
                className={`btn-float text-left p-3.5 rounded-lg border cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5EEAD4] ${
                  isSelected
                    ? 'bg-[#0F766E] text-white border-[#2DD4BF]/60 shadow-sm'
                    : 'bg-[#173038] text-slate-200 border-teal-800/60 hover:border-[#2DD4BF]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-xs font-mono-num font-semibold ${
                      isSelected ? 'text-teal-100' : 'text-[#5EEAD4]'
                    }`}
                  >
                    {step.stepNumber === '輔' ? '特別通道' : `步驟 ${step.stepNumber}`}
                  </span>
                  <span className={`text-[11px] ${isSelected ? 'text-teal-100/80' : 'text-slate-400'}`}>
                    {step.timingNote}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-snug">{step.shortTitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Blueprint Panel */}
        <div className="bg-[#152B32] rounded-xl border border-teal-800/60 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-teal-800/50">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-1.5">
                <span className="font-semibold text-[#5EEAD4]">
                  {currentStep.stepNumber === '輔' ? '銀髮友善與政府補助查詢' : `第 ${currentStep.stepNumber} 步`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.timingNote}</span>
                <span aria-hidden="true">·</span>
                <span>交付項目：{currentStep.deliverable}</span>
              </div>
              <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}>
                {currentStep.title}
              </h3>
              <p className="mt-2 text-slate-300 max-w-3xl leading-relaxed">
                {currentStep.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={handleReadStep}
              className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F2026] border border-teal-700/70 hover:border-[#2DD4BF] rounded-lg whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
            >
              <Volume2 className="w-4 h-4 text-[#5EEAD4]" />
              語音朗讀說明
            </button>
          </div>

          {/* 3-Layer Service Blueprint Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-[#5EEAD4] mb-2">01. 顧客實際體驗與行為</p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.customerAction}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-sky-300 mb-2">02. 門市顧問／技術員支援</p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.frontlineSupport}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-slate-400 mb-2">03. SmartHeart 系統後台運作</p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.backendSystem}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
