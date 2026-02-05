import React from "react";
import { CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react";
import { Card } from "../ui/Card";
import { useDocumentStore } from "../../store/documentStore";

export const VerificationSummary: React.FC = () => {
  const { getVerificationSummary } = useDocumentStore();
  const summary = getVerificationSummary();

  if (summary.totalDocuments === 0) return null;

  const stats = [
    {
      label: "Verified",
      value: summary.verified,
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-900/30",
      borderColor: "border-green-700/50",
    },
    {
      label: "Warnings",
      value: summary.warnings,
      icon: AlertTriangle,
      color: "text-yellow-400",
      bgColor: "bg-yellow-900/30",
      borderColor: "border-yellow-700/50",
    },
    {
      label: "Errors",
      value: summary.errors,
      icon: XCircle,
      color: "text-red-400",
      bgColor: "bg-red-900/30",
      borderColor: "border-red-700/50",
    },
    {
      label: "Processing",
      value: summary.pending,
      icon: Clock,
      color: "text-blue-400",
      bgColor: "bg-blue-900/30",
      borderColor: "border-blue-700/50",
    },
  ];

  return (
    <Card className="mb-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Verification Summary
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`${stat.bgColor} border ${stat.borderColor} rounded-xl p-4 text-center`}
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
