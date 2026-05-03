import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="glass-panel p-8 text-center max-w-md mx-auto my-8" role="alert">
          <h3 className="text-lg font-semibold text-tricolor-saffron mb-2">Something went wrong</h3>
          <p className="text-sm text-slate-400 mb-4">This section encountered an error. The rest of the page is still functional.</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 bg-tricolor-saffron/20 text-tricolor-saffron rounded-lg text-sm font-medium hover:bg-tricolor-saffron/30 transition-colors"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
