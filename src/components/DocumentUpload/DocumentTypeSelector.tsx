// src/components/DocumentUpload/DocumentTypeSelector.tsx

import React from "react";
import { Select } from "../ui/Select";
import { useDocumentStore } from "../../store/documentStore";
import { DocumentType, SpecificDocument } from "../../types";
import { FileText, AlertCircle } from "lucide-react";

interface DocumentTypeSelectorProps {
  selectedDocumentType: string;
  selectedSpecificDocument: string;
  onDocumentTypeChange: (value: string) => void;
  onSpecificDocumentChange: (value: string) => void;
}

export const DocumentTypeSelector: React.FC<DocumentTypeSelectorProps> = ({
  selectedDocumentType,
  selectedSpecificDocument,
  onDocumentTypeChange,
  onSpecificDocumentChange,
}) => {
  const { documentTypes } = useDocumentStore();

  const documentTypeOptions = documentTypes.map((type) => ({
    value: type.id,
    label: type.name,
    description: type.description,
  }));

  const selectedType = documentTypes.find((t) => t.id === selectedDocumentType);

  const specificDocumentOptions =
    selectedType?.requiredDocuments.map((doc) => ({
      value: doc.id,
      label: doc.name,
      description: doc.description,
    })) || [];

  const selectedSpecific = selectedType?.requiredDocuments.find(
    (d) => d.id === selectedSpecificDocument,
  );

  return (
    <div className="space-y-4">
      <Select
        label="Document Type"
        placeholder="Select document type"
        options={documentTypeOptions}
        value={selectedDocumentType}
        onChange={(value) => {
          onDocumentTypeChange(value);
          onSpecificDocumentChange("");
        }}
      />

      {selectedDocumentType && (
        <Select
          label="Select Document"
          placeholder="Choose specific document"
          options={specificDocumentOptions}
          value={selectedSpecificDocument}
          onChange={onSpecificDocumentChange}
        />
      )}

      {selectedSpecific && (
        <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <FileText className="w-5 h-5 text-purple-400 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-gray-300">
                {selectedSpecific.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-400">
                  Formats:{" "}
                  {selectedSpecific.allowedFormats
                    .map((f) => f.split("/")[1].toUpperCase())
                    .join(", ")}
                </span>
                <span className="px-2 py-1 bg-gray-800 rounded text-gray-400">
                  Max size: {selectedSpecific.maxSizeInMB}MB
                </span>
              </div>
              {selectedSpecific.requiresMultiplePages && (
                <div className="mt-3 flex items-center gap-2 text-amber-400 text-xs">
                  <AlertCircle className="w-4 h-4" />
                  <span>This document requires multiple pages</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
