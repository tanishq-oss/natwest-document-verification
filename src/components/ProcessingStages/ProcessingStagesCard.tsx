// src/components/ProcessingStages/ProcessingStagesCard.tsx

import React from "react";
import { motion } from "framer-motion";
import { ProcessingStage } from "../../types";
import { HorizontalTimeline } from "./HorizontalTimeline";

interface ProcessingStagesCardProps {
  stages: ProcessingStage[];
  title?: string;
}

export const ProcessingStagesCard: React.FC<ProcessingStagesCardProps> = ({
  stages,
  title = "Processing Document...",
}) => {
  const completedCount = stages.filter(
    (s) => s.status === "success" || s.status === "warning",
  ).length;
  const hasError = stages.some((s) => s.status === "error");
  const hasWarning = stages.some((s) => s.status === "warning");

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-gray-400 mt-1">
            {hasError ? (
              <span className="text-red-400">
                Processing stopped due to an error
              </span>
            ) : hasWarning ? (
              <span className="text-yellow-400">Processing with warnings</span>
            ) : (
              `Step ${completedCount + 1} of ${stages.length}`
            )}
          </p>
        </div>
        <div className="text-right">
          <span
            className={`
            text-2xl font-bold
            ${
              hasError
                ? "text-red-400"
                : completedCount === stages.length
                  ? "text-green-400"
                  : "text-purple-400"
            }
          `}
          >
            {Math.round((completedCount / stages.length) * 100)}%
          </span>
          <p className="text-xs text-gray-500">Complete</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-gray-700 rounded-full mb-6 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(completedCount / stages.length) * 100}%` }}
          transition={{ duration: 0.5 }}
          className={`h-full rounded-full ${
            hasError
              ? "bg-red-500"
              : hasWarning
                ? "bg-yellow-500"
                : "bg-gradient-to-r from-purple-500 to-purple-400"
          }`}
        />
      </div>

      {/* Horizontal Timeline */}
      <HorizontalTimeline stages={stages} />

      {/* Hint */}
      <p className="text-xs text-gray-500 text-center mt-4">
        💡 Hover over each stage to see details
      </p>
    </div>
  );
};
