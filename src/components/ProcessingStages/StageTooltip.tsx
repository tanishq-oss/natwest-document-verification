import React from "react";
import { motion } from "framer-motion";
import { Info, AlertTriangle, XOctagon, CheckCircle } from "lucide-react";
import { ProcessingStage } from "../../types";
import { Button } from "../ui/Button";

interface StageTooltipProps {
  stage: ProcessingStage;
  onViewDetails?: () => void;
}

export const StageTooltip: React.FC<StageTooltipProps> = ({
  stage,
  onViewDetails,
}) => {
  const getStatusIcon = () => {
    switch (stage.status) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case "error":
        return <XOctagon className="w-4 h-4 text-red-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const getStatusColor = () => {
    switch (stage.status) {
      case "success":
        return "border-green-700/50";
      case "warning":
        return "border-yellow-700/50";
      case "error":
        return "border-red-700/50";
      default:
        return "border-gray-700";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className={`
        absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2
        w-64 p-4 bg-gray-900 border rounded-xl shadow-2xl
        ${getStatusColor()}
      `}
    >
      {/* Arrow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full">
        <div className="border-8 border-transparent border-t-gray-900" />
      </div>

      {/* Header */}
      <div className="flex items-center gap-2 mb-2">
        {getStatusIcon()}
        <h4 className="text-sm font-semibold text-white">{stage.name}</h4>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-400 mb-2">{stage.description}</p>

      {/* Message */}
      {stage.message && (
        <div
          className={`
          text-xs p-2 rounded-lg mb-2
          ${
            stage.status === "error"
              ? "bg-red-900/30 text-red-300"
              : stage.status === "warning"
                ? "bg-yellow-900/30 text-yellow-300"
                : "bg-gray-800 text-gray-300"
          }
        `}
        >
          {stage.message}
        </div>
      )}

      {/* Timestamps */}
      {stage.completedAt && (
        <p className="text-xs text-gray-500">
          Completed: {new Date(stage.completedAt).toLocaleTimeString()}
        </p>
      )}

      {/* View Details Button */}
      {onViewDetails && stage.details && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewDetails}
          className="w-full mt-2 text-xs"
        >
          View Details
        </Button>
      )}
    </motion.div>
  );
};
