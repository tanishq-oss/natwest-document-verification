import React from "react";
import { motion } from "framer-motion";

interface ScoreBarProps {
  label: string;
  score: number;
  icon?: React.ReactNode;
}

export const ScoreBar: React.FC<ScoreBarProps> = ({ label, score, icon }) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getScoreTextColor = (score: number) => {
    if (score >= 90) return "text-green-400";
    if (score >= 70) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-gray-400">{icon}</span>}
          <span className="text-sm text-gray-300">{label}</span>
        </div>
        <span className={`text-sm font-semibold ${getScoreTextColor(score)}`}>
          {score.toFixed(1)}%
        </span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${getScoreColor(score)}`}
        />
      </div>
    </div>
  );
};
