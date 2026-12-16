import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="shell grid min-h-[70svh] place-items-center pt-24 text-center">
        <div>
          <h1 className="heading">Something went wrong.</h1>
          <p className="mt-3">
            Part of this page failed to load — often a network hiccup.
          </p>
          <button type="button" className="pill-btn pill-btn-accent mt-6 pr-5" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
