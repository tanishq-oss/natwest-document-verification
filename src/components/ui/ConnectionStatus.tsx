// src/components/ui/ConnectionStatus.tsx

import React, { useState, useEffect } from "react";
import { Wifi, WifiOff, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ConnectionStatusProps {
  isConnected?: boolean;
  onReconnect?: () => void;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
  isConnected: externalIsConnected,
  onReconnect,
}) => {
  // If no external prop, simulate connection status
  const [isConnected, setIsConnected] = useState(externalIsConnected ?? true);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  // Simulate connection check (replace with actual WebSocket status)
  useEffect(() => {
    if (externalIsConnected !== undefined) {
      setIsConnected(externalIsConnected);
      return;
    }

    // Simulate occasional disconnection for demo
    const interval = setInterval(() => {
      // 95% chance of staying connected
      const connected = Math.random() > 0.05;
      setIsConnected(connected);
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [externalIsConnected]);

  const handleReconnect = async () => {
    setIsReconnecting(true);

    // Simulate reconnection attempt
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsConnected(true);
    setIsReconnecting(false);

    if (onReconnect) {
      onReconnect();
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Status Indicator */}
      <button
        onClick={!isConnected ? handleReconnect : undefined}
        disabled={isReconnecting}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium
          transition-all duration-300 cursor-default
          ${
            isConnected
              ? "bg-green-900/30 text-green-400 border border-green-700/50"
              : "bg-red-900/30 text-red-400 border border-red-700/50 cursor-pointer hover:bg-red-900/50"
          }
        `}
      >
        {isReconnecting ? (
          <>
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Reconnecting...</span>
          </>
        ) : isConnected ? (
          <>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span>Live</span>
          </>
        ) : (
          <>
            <WifiOff className="w-3 h-3" />
            <span>Disconnected</span>
          </>
        )}
      </button>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute top-full right-0 mt-2 w-56 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-xl z-50"
          >
            <div className="flex items-start gap-2">
              {isConnected ? (
                <Wifi className="w-4 h-4 text-green-400 mt-0.5" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-400 mt-0.5" />
              )}
              <div>
                <p
                  className={`text-sm font-medium ${isConnected ? "text-green-400" : "text-red-400"}`}
                >
                  {isConnected ? "Connected" : "Connection Lost"}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {isConnected
                    ? "Real-time updates are active"
                    : "Click to attempt reconnection"}
                </p>
              </div>
            </div>

            {!isConnected && (
              <button
                onClick={handleReconnect}
                disabled={isReconnecting}
                className="w-full mt-3 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
              >
                {isReconnecting ? "Reconnecting..." : "Reconnect Now"}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
