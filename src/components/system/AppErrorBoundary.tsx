import { Component, type ErrorInfo, type ReactNode } from "react";
import SystemScreen from "./SystemScreen";

type AppErrorBoundaryProps = {
  children: ReactNode;
};

type AppErrorBoundaryState = {
  hasError: boolean;
};

class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  public state: AppErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): AppErrorBoundaryState {
    return {
      hasError: true,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Portfolio application error:", error, errorInfo);
  }

  private reloadWebsite = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <SystemScreen
          label="Unexpected interruption"
          title="Something did not load as expected."
          description="The site can be safely refreshed. No action is required beyond trying again."
        >
          <button className="button button--dark" onClick={this.reloadWebsite}>
            Refresh website
          </button>
        </SystemScreen>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
