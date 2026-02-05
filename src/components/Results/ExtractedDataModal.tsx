import React, { useState } from "react";
import { Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react";
import { Modal } from "../ui/Modal";
import { ExtractedDataField } from "../../types";

interface ExtractedDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  extractedData: ExtractedDataField[];
  documentName: string;
}

export const ExtractedDataModal: React.FC<ExtractedDataModalProps> = ({
  isOpen,
  onClose,
  extractedData,
  documentName,
}) => {
  const [maskedFields, setMaskedFields] = useState<Set<string>>(
    new Set(extractedData.filter((f) => f.isSensitive).map((f) => f.fieldName)),
  );

  const toggleMask = (fieldName: string) => {
    setMaskedFields((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(fieldName)) {
        newSet.delete(fieldName);
      } else {
        newSet.add(fieldName);
      }
      return newSet;
    });
  };

  const maskValue = (value: string) => {
    return "•".repeat(Math.min(value.length, 12));
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return "text-green-400";
    if (confidence >= 80) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Extracted Data - ${documentName}`}
      size="lg"
    >
      <div className="space-y-1">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 px-4 py-2 bg-gray-800/50 rounded-lg text-xs font-medium text-gray-400 uppercase">
          <div className="col-span-3">Field</div>
          <div className="col-span-3">Extracted Value</div>
          <div className="col-span-3">Actual Value</div>
          <div className="col-span-2">Confidence</div>
          <div className="col-span-1">Action</div>
        </div>

        {/* Data Rows */}
        {extractedData.map((field) => {
          const isMasked = maskedFields.has(field.fieldName);
          const valuesMatch = field.extractedValue === field.actualValue;

          return (
            <div
              key={field.fieldName}
              className="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-800/30 rounded-lg items-center hover:bg-gray-800/50 transition-colors"
            >
              {/* Field Name */}
              <div className="col-span-3">
                <span className="text-sm text-white font-medium">
                  {field.fieldLabel}
                </span>
                {field.isSensitive && (
                  <span className="ml-2 text-xs text-yellow-500">
                    Sensitive
                  </span>
                )}
              </div>

              {/* Extracted Value */}
              <div className="col-span-3">
                <span className="text-sm text-gray-300 font-mono">
                  {isMasked
                    ? maskValue(field.extractedValue)
                    : field.extractedValue}
                </span>
              </div>

              {/* Actual Value */}
              <div className="col-span-3 flex items-center gap-2">
                <span className="text-sm text-gray-300 font-mono">
                  {isMasked
                    ? maskValue(field.actualValue || "-")
                    : field.actualValue || "-"}
                </span>
                {field.actualValue &&
                  (valuesMatch ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400" />
                  ))}
              </div>

              {/* Confidence */}
              <div className="col-span-2">
                <span
                  className={`text-sm font-semibold ${getConfidenceColor(field.confidence)}`}
                >
                  {field.confidence}%
                </span>
              </div>

              {/* Toggle Mask */}
              <div className="col-span-1">
                {field.isSensitive && (
                  <button
                    onClick={() => toggleMask(field.fieldName)}
                    className="p-1.5 hover:bg-gray-700 rounded-lg transition-colors"
                    title={isMasked ? "Show value" : "Hide value"}
                  >
                    {isMasked ? (
                      <Eye className="w-4 h-4 text-gray-400" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};
