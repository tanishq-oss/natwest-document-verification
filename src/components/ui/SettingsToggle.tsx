// src/components/ui/SettingsToggle.tsx

import React, { useState } from "react";
import { Settings, X, ToggleLeft, ToggleRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettingsStore } from "../../store/settingsStore";

export const SettingsToggle: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { continueOnFailure, setContinueOnFailure } = useSettingsStore();

  return (
    <>
      {/* Settings Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
        title="Settings"
      >
        <Settings className="w-5 h-5 text-gray-400" />
      </button>

      {/* Settings Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-80 bg-gray-900 border-l border-gray-700 shadow-2xl z-50"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <h3 className="text-lg font-semibold text-white">Settings</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Settings Options */}
              <div className="p-4 space-y-6">
                {/* Continue on Failure */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">
                        Continue on Failure
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Process remaining stages even if one fails
                      </p>
                    </div>
                    <button
                      onClick={() => setContinueOnFailure(!continueOnFailure)}
                      className="text-purple-400"
                    >
                      {continueOnFailure ? (
                        <ToggleRight className="w-10 h-10" />
                      ) : (
                        <ToggleLeft className="w-10 h-10 text-gray-500" />
                      )}
                    </button>
                  </div>

                  {/* Status indicator */}
                  <div
                    className={`
                    text-xs px-3 py-2 rounded-lg
                    ${
                      continueOnFailure
                        ? "bg-purple-900/30 text-purple-300 border border-purple-700/50"
                        : "bg-gray-800 text-gray-400 border border-gray-700"
                    }
                  `}
                  >
                    {continueOnFailure
                      ? "✓ Will show scores even with failed stages"
                      : "✗ Processing stops on first failure"}
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-700" />

                {/* More settings can be added here */}
                <div className="text-xs text-gray-500 text-center">
                  More settings coming soon...
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
