import { useEffect, useState, type ReactNode } from "react";
import OfflineScreen from "./OfflineScreen";

type ConnectionGateProps = {
  children: ReactNode;
};

function ConnectionGate({ children }: ConnectionGateProps) {
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }

    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  function retryConnection() {
    setIsOnline(navigator.onLine);
  }

  if (!isOnline) {
    return <OfflineScreen onRetry={retryConnection} />;
  }

  return <>{children}</>;
}

export default ConnectionGate;
