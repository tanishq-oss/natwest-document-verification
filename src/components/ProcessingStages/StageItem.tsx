import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { motion } from "framer-motion";
import { ProcessingStage, StageStatus } from "../../types";
import { StageTooltip } from "./StageTooltip";

interface StageItemProps {
  stage: ProcessingStage;
  compact?: boolean;
}

export const StageItem: React.FC<StageItemProps> = ({
  stage,
  compact = false,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const getStatusIcon = (status: StageStatus) => {
    const iconClass = compact ? "w-4 h-4" : "w-5 h-5";

    switch (status) {
      case "success":
        return <CheckCircle2 className={`${iconClass} text-green-400`} />;
      case "warning":
        return <AlertCircle className={`${iconClass} text-yellow-400`} />;
      case "error":
        return <XCircle className={`${iconClass} text-red-400`} />;
      case "processing":
        return (
          <Loader2 className={`${iconClass} text-purple-400 animate-spin`} />
        );
      default:
        return <Clock className={`${iconClass} text-gray-500`} />;
    }
  };

  const getStatusBgColor = (status: StageStatus) => {
    switch (status) {
      case "success":
        return "bg-green-900/30 border-green-700/50 hover:bg-green-900/50";
      case "warning":
        return "bg-yellow-900/30 border-yellow-700/50 hover:bg-yellow-900/50";
      case "error":
        return "bg-red-900/30 border-red-700/50 hover:bg-red-900/50";
      case "processing":
        return "bg-purple-900/30 border-purple-700/50";
      default:
        return "bg-gray-800/50 border-gray-700/50";
    }
  };

  const hasDetails = stage.message || stage.details;

  return (
    <div className="relative">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`
          relative flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
          ${getStatusBgColor(stage.status)}
          ${compact ? "px-2 py-1" : "px-3 py-2"}
        `}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {getStatusIcon(stage.status)}
        {!compact && (
          <span className="text-sm text-white font-medium">{stage.name}</span>
        )}
      </motion.div>

      {/* Tooltip */}
      {showTooltip && (
        <StageTooltip
          stage={stage}
          onViewDetails={
            hasDetails
              ? () => console.log("View details:", stage.id)
              : undefined
          }
        />
      )}
    </div>
  );
};
