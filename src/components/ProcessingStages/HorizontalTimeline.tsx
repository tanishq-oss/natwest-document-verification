// src/components/ProcessingStages/HorizontalTimeline.tsx

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  Loader2,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ProcessingStage, StageStatus } from "../../types";
import { Button } from "../ui/Button";

interface HorizontalTimelineProps {
  stages: ProcessingStage[];
}

// Stage icon mapping
const stageIcons: Record<string, string> = {
  ingestion: "📥",
  extraction: "📄",
  classification: "🏷️",
  validation: "✔️",
  quality_check: "🔍",
  fraud_detection: "🛡️",
  verification: "✅",
};

export const HorizontalTimeline: React.FC<HorizontalTimelineProps> = ({
  stages,
}) => {
  const [hoveredStage, setHoveredStage] = useState<string | null>(null);
  const [showDetailsModal, setShowDetailsModal] =
    useState<ProcessingStage | null>(null);

  const getStatusIcon = (status: StageStatus) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="w-5 h-5 text-green-400" />;
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case "error":
        return <XCircle className="w-5 h-5 text-red-400" />;
      case "processing":
        return <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getNodeStyles = (status: StageStatus) => {
    switch (status) {
      case "success":
        return {
          bg: "bg-green-500",
          border: "border-green-400",
          ring: "ring-green-400/30",
          text: "text-green-400",
        };
      case "warning":
        return {
          bg: "bg-yellow-500",
          border: "border-yellow-400",
          ring: "ring-yellow-400/30",
          text: "text-yellow-400",
        };
      case "error":
        return {
          bg: "bg-red-500",
          border: "border-red-400",
          ring: "ring-red-400/30",
          text: "text-red-400",
        };
      case "processing":
        return {
          bg: "bg-purple-500",
          border: "border-purple-400",
          ring: "ring-purple-400/30",
          text: "text-purple-400",
        };
      default:
        return {
          bg: "bg-gray-700",
          border: "border-gray-600",
          ring: "ring-gray-600/30",
          text: "text-gray-500",
        };
    }
  };

  const getLineColor = (
    currentStatus: StageStatus,
    nextStatus: StageStatus,
  ) => {
    if (currentStatus === "success" || currentStatus === "warning") {
      return "bg-green-500";
    }
    if (currentStatus === "processing") {
      return "bg-gradient-to-r from-purple-500 to-gray-700";
    }
    return "bg-gray-700";
  };

  return (
    <div className="w-full">
      {/* Timeline Container */}
      <div className="relative">
        {/* Horizontal Scroll Wrapper */}
        <div className="overflow-x-auto pb-4">
          <div className="flex items-start justify-between min-w-max px-4">
            {stages.map((stage, index) => {
              const styles = getNodeStyles(stage.status);
              const isLast = index === stages.length - 1;
              const isHovered = hoveredStage === stage.id;
              const hasMessage = stage.message || stage.details;
              const isActive = stage.status === "processing";
              const isCompleted =
                stage.status === "success" ||
                stage.status === "warning" ||
                stage.status === "error";

              return (
                <div
                  key={stage.id}
                  className="flex flex-col items-center relative"
                  style={{ minWidth: "120px" }}
                >
                  {/* Connection Line */}
                  {!isLast && (
                    <div
                      className={`absolute top-6 left-1/2 h-1 ${getLineColor(stage.status, stages[index + 1]?.status)}`}
                      style={{ width: "120px", marginLeft: "0" }}
                    />
                  )}

                  {/* Node */}
                  <div
                    className="relative z-10"
                    onMouseEnter={() => setHoveredStage(stage.id)}
                    onMouseLeave={() => setHoveredStage(null)}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 200,
                      }}
                      className={`
                        w-12 h-12 rounded-full flex items-center justify-center cursor-pointer
                        border-2 ${styles.border} ${isActive ? "ring-4 " + styles.ring : ""}
                        ${isCompleted ? styles.bg : "bg-gray-900"}
                        transition-all duration-300 hover:scale-110
                      `}
                    >
                      {isCompleted ? (
                        <span className="text-white">
                          {getStatusIcon(stage.status)}
                        </span>
                      ) : isActive ? (
                        <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />
                      ) : (
                        <span className="text-lg">
                          {stageIcons[stage.id] || "📋"}
                        </span>
                      )}
                    </motion.div>

                    {/* Hover Tooltip */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className={`
                            absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-3
                            w-64 p-4 bg-gray-900 border rounded-xl shadow-2xl
                            ${
                              stage.status === "error"
                                ? "border-red-700/50"
                                : stage.status === "warning"
                                  ? "border-yellow-700/50"
                                  : stage.status === "success"
                                    ? "border-green-700/50"
                                    : "border-gray-700"
                            }
                          `}
                        >
                          {/* Tooltip Arrow */}
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
                            <div className="border-8 border-transparent border-t-gray-900" />
                          </div>

                          {/* Tooltip Header */}
                          <div className="flex items-center gap-2 mb-2">
                            {getStatusIcon(stage.status)}
                            <h4 className="text-sm font-semibold text-white">
                              {stage.name}
                            </h4>
                          </div>

                          {/* Description */}
                          <p className="text-xs text-gray-400 mb-2">
                            {stage.description}
                          </p>

                          {/* Status Message */}
                          {stage.message && (
                            <div
                              className={`
                              text-xs p-2 rounded-lg mb-2
                              ${
                                stage.status === "error"
                                  ? "bg-red-900/30 text-red-300"
                                  : stage.status === "warning"
                                    ? "bg-yellow-900/30 text-yellow-300"
                                    : stage.status === "success"
                                      ? "bg-green-900/30 text-green-300"
                                      : "bg-gray-800 text-gray-300"
                              }
                            `}
                            >
                              <p className="font-medium">{stage.message}</p>
                            </div>
                          )}

                          {/* Details Preview */}
                          {stage.details && (
                            <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                              {stage.details}
                            </p>
                          )}

                          {/* View Details Button */}
                          {hasMessage &&
                            (stage.status === "warning" ||
                              stage.status === "error") && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setShowDetailsModal(stage)}
                                className="w-full text-xs"
                                leftIcon={<Info className="w-3 h-3" />}
                              >
                                View Details
                              </Button>
                            )}

                          {/* Timestamp */}
                          {stage.completedAt && (
                            <p className="text-xs text-gray-600 mt-2 text-center">
                              {new Date(stage.completedAt).toLocaleTimeString()}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Label */}
                  <p
                    className={`
                    mt-3 text-xs font-medium text-center max-w-[100px]
                    ${
                      isActive
                        ? "text-purple-400"
                        : isCompleted
                          ? styles.text
                          : "text-gray-500"
                    }
                  `}
                  >
                    {stage.name}
                  </p>

                  {/* Status Indicator */}
                  {isActive && (
                    <span className="text-xs text-purple-400 animate-pulse mt-1">
                      Processing...
                    </span>
                  )}
                  {stage.status === "warning" && (
                    <span className="text-xs text-yellow-400 mt-1">
                      ⚠️ Warning
                    </span>
                  )}
                  {stage.status === "error" && (
                    <span className="text-xs text-red-400 mt-1">❌ Failed</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {showDetailsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowDetailsModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`
                w-full max-w-md bg-gray-900 rounded-xl border shadow-2xl overflow-hidden
                ${
                  showDetailsModal.status === "error"
                    ? "border-red-700/50"
                    : showDetailsModal.status === "warning"
                      ? "border-yellow-700/50"
                      : "border-gray-700"
                }
              `}
            >
              {/* Modal Header */}
              <div
                className={`
                px-6 py-4 border-b
                ${
                  showDetailsModal.status === "error"
                    ? "bg-red-900/20 border-red-800/50"
                    : showDetailsModal.status === "warning"
                      ? "bg-yellow-900/20 border-yellow-800/50"
                      : "bg-gray-800 border-gray-700"
                }
              `}
              >
                <div className="flex items-center gap-3">
                  {getStatusIcon(showDetailsModal.status)}
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {showDetailsModal.name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {showDetailsModal.status === "error"
                        ? "Processing Failed"
                        : showDetailsModal.status === "warning"
                          ? "Completed with Warnings"
                          : "Stage Details"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-400 mb-1">
                    Description
                  </h4>
                  <p className="text-white">{showDetailsModal.description}</p>
                </div>

                {showDetailsModal.message && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-1">
                      Status Message
                    </h4>
                    <div
                      className={`
                      p-3 rounded-lg
                      ${
                        showDetailsModal.status === "error"
                          ? "bg-red-900/30 text-red-300"
                          : showDetailsModal.status === "warning"
                            ? "bg-yellow-900/30 text-yellow-300"
                            : "bg-gray-800 text-gray-300"
                      }
                    `}
                    >
                      {showDetailsModal.message}
                    </div>
                  </div>
                )}

                {showDetailsModal.details && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-1">
                      Details
                    </h4>
                    <p className="text-gray-300 text-sm">
                      {showDetailsModal.details}
                    </p>
                  </div>
                )}

                {showDetailsModal.completedAt && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-1">
                      Completed At
                    </h4>
                    <p className="text-gray-300 text-sm">
                      {new Date(showDetailsModal.completedAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-gray-800/50 border-t border-gray-700 flex justify-end">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setShowDetailsModal(null)}
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
