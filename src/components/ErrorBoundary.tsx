import React from 'react';

interface Props {
  children: React.ReactNode;
  /** Shown instead of the app when something below crashes. */
  fallback?: (reset: () => void) => React.ReactNode;
}

export class ErrorBoundary extends React.Component<Props, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ui] render error:', error, info.componentStack);
  }

  reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(this.reset);
    return (
      <div role="alert" className="mx-auto max-w-md p-8 text-center">
        <h2 className="text-lg font-bold">Something went wrong</h2>
        <p className="mt-2 text-sm opacity-70">This section failed to load. Your saved items and drafts are safe.</p>
        <div className="mt-5 flex justify-center gap-2">
          <button onClick={this.reset} className="px-4 py-2 rounded-xl bg-[#1b5e20] text-white text-sm font-bold cursor-pointer">
            Try again
          </button>
          <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-xl border border-current/30 text-sm font-semibold cursor-pointer">
            Reload
          </button>
        </div>
      </div>
    );
  }
}
