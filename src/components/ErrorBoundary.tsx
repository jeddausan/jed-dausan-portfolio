import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="wrap grid min-h-[70svh] place-items-center pt-24 text-center">
        <div>
          <h1 className="display text-[2.6rem]">Something went wrong.</h1>
          <p className="mt-3 muted">
            Part of this page failed to load — often a network hiccup.
          </p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
