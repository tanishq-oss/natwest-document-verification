// src/components/ProcessingStages/ProcessingTimeline.tsx

import React from "react";
import { ProcessingStage } from "../../types";
import { StageItem } from "./StageItem";

interface ProcessingTimelineProps {
  stages: ProcessingStage[];
  compact?: boolean;
}

export const ProcessingTimeline: React.FC<ProcessingTimelineProps> = ({
  stages,
  compact = false,
}) => {
  return (
    <div
      className={`flex items-center ${compact ? "gap-1" : "gap-2"} flex-wrap`}
    >
      {stages.map((stage, index) => (
        <React.Fragment key={stage.id}>
          <StageItem stage={stage} compact={compact} />
          {index < stages.length - 1 && (
            <div className={`h-px ${compact ? "w-4" : "w-8"} bg-gray-700`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
