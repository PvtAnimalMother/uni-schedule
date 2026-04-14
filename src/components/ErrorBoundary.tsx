import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-text-muted">
          <AlertTriangle size={48} className="mb-4 text-danger" />
          <p className="text-sm">Что-то пошло не так</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 text-sm text-primary hover:underline"
          >
            Попробовать снова
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
