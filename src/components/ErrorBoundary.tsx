import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || '發生未預期的系統錯誤',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#111B24] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-xl border border-slate-700 bg-[#182632] p-6 space-y-4">
            <h1 className="text-xl font-bold text-white">頁面載入發生異常</h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              系統處理資料時遇到問題，請重新整理頁面或稍後再試。
            </p>
            <p className="text-xs font-mono text-slate-400 break-all bg-[#0F1922] p-3 rounded-lg border border-slate-700/80">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-float px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
            >
              重新載入網頁
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
