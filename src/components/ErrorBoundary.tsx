import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let displayMessage = 'Something went wrong while communicating with our servers.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed && typeof parsed.error === 'string' && parsed.error.length > 0) {
        displayMessage = parsed.error.includes('permission')
          ? 'You do not have permission to perform this action. Please verify your signed-in Google account.'
          : parsed.error;
      }
    } catch {
      if (error.message) {
        displayMessage = error.message;
      }
    }
    return {
      hasError: true,
      message: displayMessage,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-6 py-12">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-7 shadow-sm text-center">
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              Unable to complete request
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, message: '' })}
              className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#132844] transition-colors cursor-pointer"
            >
              Return to page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
