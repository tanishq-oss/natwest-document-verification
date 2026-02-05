// src/components/DocumentUpload/DocumentUploadCard.tsx

import React, { useState } from "react";
import { Upload, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/Card";
import { Button } from "../ui/Button";
import { DocumentTypeSelector } from "./DocumentTypeSelector";
import { FileDropzone } from "./FileDropzone";
import { useDocumentStore } from "../../store/documentStore";
import { UploadedFile } from "../../types";
import { api } from "../../services/api";
import { v4 as uuidv4 } from "uuid";

interface DocumentUploadCardProps {
  onUploadComplete: (documentId: string) => void;
}

export const DocumentUploadCard: React.FC<DocumentUploadCardProps> = ({
  onUploadComplete,
}) => {
  const { documentTypes, addDocument, processingStageTemplates } =
    useDocumentStore();

  const [selectedDocumentType, setSelectedDocumentType] = useState("");
  const [selectedSpecificDocument, setSelectedSpecificDocument] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const documentType = documentTypes.find((t) => t.id === selectedDocumentType);
  const specificDocument = documentType?.requiredDocuments.find(
    (d) => d.id === selectedSpecificDocument,
  );

  const canUpload = () => {
    if (!specificDocument) return false;
    if (uploadedFiles.length === 0) return false;

    if (specificDocument.requiresMultiplePages) {
      return uploadedFiles.length === specificDocument.requiredPages?.length;
    }

    return true;
  };

  const handleUpload = async () => {
    if (!canUpload() || !specificDocument || !documentType) return;

    setIsUploading(true);

    try {
      const documentId = uuidv4();

      // Create processing stages from templates
      const stages = processingStageTemplates.map((template) => ({
        id: template.id,
        name: template.name,
        description: template.description,
        status: "pending" as const,
      }));

      // Add document to store
      addDocument({
        id: documentId,
        documentTypeId: documentType.id,
        documentTypeName: documentType.name,
        specificDocumentId: specificDocument.id,
        specificDocumentName: specificDocument.name,
        files: uploadedFiles,
        status: "uploaded",
        processingStages: stages,
        uploadedAt: new Date(),
      });

      // Reset form
      setSelectedDocumentType("");
      setSelectedSpecificDocument("");
      setUploadedFiles([]);

      // Trigger processing
      onUploadComplete(documentId);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-purple-600/20 rounded-lg">
            <Upload className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <CardTitle>Upload Document</CardTitle>
            <CardDescription>
              Select the document type and upload your files for verification
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <div className="space-y-6">
        {/* Document Type Selection */}
        <DocumentTypeSelector
          selectedDocumentType={selectedDocumentType}
          selectedSpecificDocument={selectedSpecificDocument}
          onDocumentTypeChange={setSelectedDocumentType}
          onSpecificDocumentChange={setSelectedSpecificDocument}
        />

        {/* File Upload */}
        {specificDocument && (
          <FileDropzone
            specificDocument={specificDocument}
            uploadedFiles={uploadedFiles}
            onFilesChange={setUploadedFiles}
          />
        )}

        {/* Upload Button */}
        {specificDocument && (
          <div className="flex justify-end pt-4 border-t border-gray-700">
            <Button
              onClick={handleUpload}
              disabled={!canUpload()}
              isLoading={isUploading}
              rightIcon={<ChevronRight className="w-4 h-4" />}
            >
              Upload & Verify
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};
