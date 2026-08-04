import { useState } from "react";
import SystemScreen from "./SystemScreen";

type OfflineScreenProps = {
  onRetry: () => void;
};

function OfflineScreen({ onRetry }: OfflineScreenProps) {
  const [message, setMessage] = useState(
    "Your connection appears to be unavailable. Reconnect when you are ready, then check again.",
  );

  function handleRetry() {
    if (navigator.onLine) {
      setMessage("Connection restored. Returning you to the portfolio...");
      onRetry();
      return;
    }

    setMessage(
      "You are still offline. Reconnect to the internet, then check your connection again.",
    );
  }

  return (
    <SystemScreen
      label="Connection unavailable"
      title="You’re offline."
      description={message}
    >
      <button className="button button--dark" onClick={handleRetry}>
        Check connection
      </button>
    </SystemScreen>
  );
}

export default OfflineScreen;
