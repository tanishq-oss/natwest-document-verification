// src/components/Results/DocumentResultCard.tsx

import React, { useState } from "react";
import {
  FileText,
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  RotateCcw,
  Trash2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { ScoreBar } from "./ScoreBar";
import { ExtractedDataModal } from "./ExtractedDataModal";
import { ProcessingStagesCard } from "../ProcessingStages/ProcessingStagesCard";
import { UploadedDocument } from "../../types";

interface DocumentResultCardProps {
  document: UploadedDocument;
  onReprocess?: (documentId: string) => void;
  onDelete?: (documentId: string) => void;
}

export const DocumentResultCard: React.FC<DocumentResultCardProps> = ({
  document,
  onReprocess,
  onDelete,
}) => {
  const [showExtractedData, setShowExtractedData] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const isProcessing =
    document.status === "processing" || document.status === "uploaded";
  const hasError = document.status === "error";
  const isComplete = document.status === "completed" && document.result;

  const getStatusBadge = () => {
    if (isProcessing) {
      return <Badge variant="info">Processing</Badge>;
    }

    if (hasError) {
      return (
        <Badge variant="error">
          <XCircle className="w-3 h-3 mr-1" />
          Failed
        </Badge>
      );
    }

    if (!document.result) return null;

    switch (document.result.overallStatus) {
      case "verified":
        return (
          <Badge variant="success">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        );
      case "warning":
        return (
          <Badge variant="warning">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Warning
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="error">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        );
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden"
      >
        {/* Header - Always Visible */}
        <div
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-800/30 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-3">
            <div
              className={`
              w-12 h-12 rounded-xl flex items-center justify-center
              ${
                isProcessing
                  ? "bg-purple-900/30"
                  : hasError
                    ? "bg-red-900/30"
                    : "bg-blue-900/30"
              }
            `}
            >
              <FileText
                className={`
                w-6 h-6 
                ${
                  isProcessing
                    ? "text-purple-400"
                    : hasError
                      ? "text-red-400"
                      : "text-blue-400"
                }
              `}
              />
            </div>
            <div>
              <h3 className="text-white font-semibold">
                {document.specificDocumentName}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm text-gray-400">
                  {document.documentTypeName}
                </span>
                <span className="text-gray-600">•</span>
                <span className="text-xs text-gray-500">
                  {document.files.map((f) => f.file.name).join(", ")}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {getStatusBadge()}
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>

        {/* Expandable Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-t border-gray-700"
            >
              <div className="p-4">
                {/* Processing Stages - Show when processing */}
                {(isProcessing || hasError) && (
                  <ProcessingStagesCard
                    stages={document.processingStages}
                    title={
                      hasError ? "Processing Failed" : "Verifying Document..."
                    }
                  />
                )}

                {/* Results - Show when complete */}
                {isComplete && document.result && (
                  <div className="space-y-6">
                    {/* Scores */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <ScoreBar
                        label="Quality Score"
                        score={document.result.qualityScore}
                        icon={<Zap className="w-4 h-4" />}
                      />
                      <ScoreBar
                        label="Authenticity Score"
                        score={document.result.authenticityScore}
                        icon={<Shield className="w-4 h-4" />}
                      />
                    </div>

                    {/* Warnings */}
                    {document.result.warnings.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-yellow-400 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4" />
                          Warnings ({document.result.warnings.length})
                        </h4>
                        {document.result.warnings.map((warning, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 text-sm bg-yellow-900/20 border border-yellow-800/50 rounded-lg p-3"
                          >
                            <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-yellow-300">
                                {warning.message}
                              </p>
                              <p className="text-yellow-200/60 text-xs mt-1">
                                {warning.details}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Errors */}
                    {document.result.errors.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-red-400 flex items-center gap-2">
                          <XCircle className="w-4 h-4" />
                          Errors ({document.result.errors.length})
                        </h4>
                        {document.result.errors.map((error, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 text-sm bg-red-900/20 border border-red-800/50 rounded-lg p-3"
                          >
                            <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-red-300">{error.message}</p>
                              <p className="text-red-200/60 text-xs mt-1">
                                {error.details}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-gray-700">
                  {isComplete && document.result && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowExtractedData(true)}
                      leftIcon={<Eye className="w-4 h-4" />}
                    >
                      Extracted Data
                    </Button>
                  )}

                  {onReprocess && (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => onReprocess(document.id)}
                      leftIcon={<RotateCcw className="w-4 h-4" />}
                    >
                      Reprocess
                    </Button>
                  )}

                  {onDelete && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(document.id)}
                      leftIcon={<Trash2 className="w-4 h-4" />}
                      className="text-red-400 hover:text-red-300 hover:bg-red-900/20 ml-auto"
                    >
                      Delete
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Extracted Data Modal */}
      {document.result && (
        <ExtractedDataModal
          isOpen={showExtractedData}
          onClose={() => setShowExtractedData(false)}
          extractedData={document.result.extractedData}
          documentName={document.specificDocumentName}
        />
      )}
    </>
  );
};
