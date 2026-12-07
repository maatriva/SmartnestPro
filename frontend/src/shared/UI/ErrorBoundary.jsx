import React from "react";
import { Link } from "react-router-dom";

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

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null });
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-20 text-center bg-(--bg) text-(--text)">
          <div className="max-w-md w-full clay-card-light bg-(--surface) p-8 rounded-3xl border border-(--border-card) shadow-sm space-y-4">
            <h2 className="text-2xl font-bold text-(--text-primary) font-display">
              Something went wrong
            </h2>
            <p className="text-sm text-(--text-secondary)">
              We encountered an unexpected issue loading this page.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="px-5 py-2.5 clay-btn clay-btn-secondary text-xs font-semibold cursor-pointer"
              >
                Try Again
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="px-5 py-2.5 clay-btn clay-btn-primary text-xs font-semibold text-white"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
