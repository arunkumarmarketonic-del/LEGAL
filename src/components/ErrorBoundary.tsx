import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      let friendlyDetail =
        'A temporary connection or authorization issue interrupted this action. Please try reloading.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendlyDetail = `Database operation (${parsed.operationType || 'request'}) could not complete: ${parsed.error}`;
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F6F8] p-6">
          <div className="bg-white border border-slate-200 p-8 max-w-lg w-full">
            <div className="flex items-center gap-3 text-[#101F35] mb-3">
              <AlertTriangle className="w-5 h-5 text-[#B99A5B] shrink-0" />
              <h1 className="font-serif-editorial text-2xl font-semibold">
                Vidhi Chambers — Notice
              </h1>
            </div>
            <p className="text-sm text-[#343B45] leading-relaxed mb-6">{friendlyDetail}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#101F35] text-white hover:bg-[#202A35] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload Page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
