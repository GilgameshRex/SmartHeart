import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getFourAssistMechanisms, getOmoSteps, PageId } from '../data/smartHeartData';
import { speakText } from '../utils/speech';

interface OmoJourneySectionProps {
  seniorMode: boolean;
  onNavigate: (page: PageId) => void;
}

export default function OmoJourneySection({ seniorMode, onNavigate }: OmoJourneySectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const omoSteps = getOmoSteps(lang);
  const assistMechanisms = getFourAssistMechanisms(lang);

  const [selectedId, setSelectedId] = useState<string>(omoSteps[0].id);
  const currentStep = omoSteps.find((s) => s.id === selectedId) ?? omoSteps[0];

  useEffect(() => {
    if (!omoSteps.some((s) => s.id === selectedId)) {
      setSelectedId(omoSteps[0].id);
    }
  }, [lang, omoSteps, selectedId]);

  const handleReadStep = () => {
    const text = isEn
      ? `Step ${currentStep.stepNumber}, ${currentStep.title}. ${currentStep.summary} Customer action: ${currentStep.customerAction}`
      : `步驟 ${currentStep.stepNumber}，${currentStep.title}。${currentStep.summary} 顧客會進行：${currentStep.customerAction}`;
    speakText(text, lang);
  };

  return (
    <section
      id="journey"
      className="py-16 lg:py-20 bg-[#102329] text-slate-100 border-b border-teal-900/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#5EEAD4] mb-2">
              {isEn
                ? 'OMO Caring Advisory Journey · Digital City Empowerment'
                : 'OMO 揪感心顧問服務旅程 · Digital City 門市賦能'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isEn
                ? '5-Step Seamless Journey With 3-Tier Smart Triage'
                : '五步無縫顧問旅程，搭配三級智慧分流不漏接'}
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            {isEn
              ? 'Select any stage below to inspect the customer journey, store & regional support, and SmartPlanner RAG backend workflow.'
              : '點擊任一階段，查看顧客體驗、門市與區域技術支援，以及 SmartPlanner 企業知識庫（RAG）的協作流程。'}
          </p>
        </div>

        {/* Interactive Step Selector Bar */}
        <div
          role="tablist"
          aria-label={isEn ? 'OMO Service Blueprint Steps' : 'OMO 服務藍圖步驟'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-8"
        >
          {omoSteps.map((step) => {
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
                    {step.id === 'smart-triage-system'
                      ? isEn
                        ? 'Triage'
                        : '分流系統'
                      : isEn
                      ? `Step ${step.stepNumber}`
                      : `步驟 ${step.stepNumber}`}
                  </span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? 'text-teal-100/80' : 'text-slate-400'
                    }`}
                  >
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
                  {currentStep.id === 'smart-triage-system'
                    ? isEn
                      ? 'SmartPlanner 3-Tier Triage'
                      : 'SmartPlanner 三級分流機制'
                    : isEn
                    ? `Step ${currentStep.stepNumber}`
                    : `第 ${currentStep.stepNumber} 步`}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.timingNote}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {isEn ? `Deliverable: ${currentStep.deliverable}` : `交付成果：${currentStep.deliverable}`}
                </span>
              </div>
              <h3 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}>
                {currentStep.title}
              </h3>
              <p className="mt-2 text-slate-300 max-w-3xl leading-relaxed">{currentStep.summary}</p>
            </div>

            <button
              type="button"
              onClick={handleReadStep}
              className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0F2026] border border-teal-700/70 hover:border-[#2DD4BF] rounded-lg whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
            >
              <Volume2 className="w-4 h-4 text-[#5EEAD4]" />
              {isEn ? 'Read Aloud' : '語音朗讀說明'}
            </button>
          </div>

          {/* 3-Layer Service Blueprint Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-[#5EEAD4] mb-2">
                {isEn ? '01. Customer Experience' : '01. 顧客實際體驗與行為'}
              </p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.customerAction}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-sky-300 mb-2">
                {isEn ? '02. Advisor & Regional Support' : '02. 門市顧問／區域工程支援'}
              </p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.frontlineSupport}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-[#0F2026] border border-teal-900/70">
              <p className="text-xs font-semibold text-slate-400 mb-2">
                {isEn ? '03. SmartPlanner System & RAG KB' : '03. SmartPlanner 系統與知識庫'}
              </p>
              <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                {currentStep.backendSystem}
              </p>
            </div>
          </div>

          {/* Four Assist Mechanisms */}
          <div className="mt-6 pt-6 border-t border-teal-800/50">
            <p className="text-xs font-semibold text-[#5EEAD4] mb-3">
              {isEn
                ? 'SmartPlanner Store Copilot 4 Assist Mechanisms (1 AI Robot + 4 Zone Dashboards)'
                : 'SmartPlanner 門市 Copilot 四大輔助機制（1 台 AI 機器人 + 4 台分區智慧型儀表板）'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {assistMechanisms.map((mech) => (
                <div key={mech.title} className="p-3.5 rounded-lg bg-[#0F2026] border border-teal-900/70">
                  <p className="text-sm font-bold text-white">{mech.title}</p>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{mech.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Page Footer Navigation */}
        <div className="mt-8 pt-6 border-t border-teal-900/60 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#152B32] border border-teal-800/70 hover:border-[#2DD4BF] rounded-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isEn ? 'Back to Home' : '返回首頁'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="btn-float inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
          >
            {isEn ? 'Go to 3-Min Life Quiz' : '前往生活測驗'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
