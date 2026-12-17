import { Component, type ErrorInfo, type ReactNode } from 'react';

export interface CosmosErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallback?: ReactNode;
}

interface CosmosErrorBoundaryState {
  readonly hasError: boolean;
}

export class CosmosErrorBoundary extends Component<
  CosmosErrorBoundaryProps,
  CosmosErrorBoundaryState
> {
  public override state: CosmosErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): CosmosErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(_error: Error, _info: ErrorInfo): void {}

  public override render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}
