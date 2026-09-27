import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101221] text-[#e1e1f5] flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 mb-6 text-2xl font-bold">
            !
          </div>
          <h1 className="text-2xl font-bold mb-2">Telemetry Fault Detected</h1>
          <p className="text-sm text-gray-400 max-w-md mb-6">
            {this.state.error?.message || "An unexpected error occurred while rendering the telemetry interface."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-lg bg-[#ddb7ff] text-[#490080] font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Re-initialize Console
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
