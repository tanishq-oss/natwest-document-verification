// src/components/DocumentUpload/FileDropzone.tsx

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X, AlertCircle, Image, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SpecificDocument, UploadedFile, PageRequirement } from "../../types";
import { Button } from "../ui/Button";

interface FileDropzoneProps {
  specificDocument: SpecificDocument;
  uploadedFiles: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  specificDocument,
  uploadedFiles,
  onFilesChange,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [activePageId, setActivePageId] = useState<string | null>(
    specificDocument.requiredPages?.[0]?.id || null,
  );

  const validateFile = (file: File): string | null => {
    if (!specificDocument.allowedFormats.includes(file.type)) {
      const allowedExts = specificDocument.allowedFormats
        .map((f) => f.split("/")[1].toUpperCase())
        .join(", ");
      return `Invalid format. Allowed: ${allowedExts}`;
    }

    const maxSizeBytes = specificDocument.maxSizeInMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return `File too large. Max size: ${specificDocument.maxSizeInMB}MB`;
    }

    return null;
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setError(null);

      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      const validationError = validateFile(file);

      if (validationError) {
        setError(validationError);
        return;
      }

      const newFile: UploadedFile = {
        id: `file_${Date.now()}`,
        file,
        preview: URL.createObjectURL(file),
        pageId: activePageId || undefined,
        pageName: specificDocument.requiredPages?.find(
          (p) => p.id === activePageId,
        )?.name,
      };

      if (specificDocument.requiresMultiplePages) {
        // Replace file for the current page
        const existingIndex = uploadedFiles.findIndex(
          (f) => f.pageId === activePageId,
        );
        if (existingIndex >= 0) {
          const newFiles = [...uploadedFiles];
          newFiles[existingIndex] = newFile;
          onFilesChange(newFiles);
        } else {
          onFilesChange([...uploadedFiles, newFile]);
        }

        // Auto-switch to next page if available
        const currentPageIndex = specificDocument.requiredPages?.findIndex(
          (p) => p.id === activePageId,
        );
        const nextPage =
          specificDocument.requiredPages?.[currentPageIndex! + 1];
        if (nextPage) {
          setActivePageId(nextPage.id);
        }
      } else {
        onFilesChange([newFile]);
      }
    },
    [specificDocument, uploadedFiles, onFilesChange, activePageId],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: specificDocument.allowedFormats.reduce(
      (acc, format) => {
        acc[format] = [];
        return acc;
      },
      {} as Record<string, string[]>,
    ),
  });

  const removeFile = (fileId: string) => {
    const file = uploadedFiles.find((f) => f.id === fileId);
    if (file) {
      URL.revokeObjectURL(file.preview);
    }
    onFilesChange(uploadedFiles.filter((f) => f.id !== fileId));
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) {
      return <Image className="w-5 h-5 text-purple-400" />;
    }
    return <FileText className="w-5 h-5 text-blue-400" />;
  };

  const currentPageFile = specificDocument.requiresMultiplePages
    ? uploadedFiles.find((f) => f.pageId === activePageId)
    : uploadedFiles[0];

  return (
    <div className="space-y-4">
      {/* Page Tabs for Multi-page Documents */}
      {specificDocument.requiresMultiplePages &&
        specificDocument.requiredPages && (
          <div className="flex gap-2">
            {specificDocument.requiredPages.map((page) => {
              const hasFile = uploadedFiles.some((f) => f.pageId === page.id);
              return (
                <button
                  key={page.id}
                  onClick={() => setActivePageId(page.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activePageId === page.id
                      ? "bg-purple-600 text-white"
                      : hasFile
                        ? "bg-green-900/30 text-green-400 border border-green-700/50"
                        : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  {page.name}
                  {hasFile && (
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        )}

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? "border-purple-500 bg-purple-500/10"
            : error
              ? "border-red-500 bg-red-500/5"
              : "border-gray-600 hover:border-purple-500/50 hover:bg-gray-800/50"
        }`}
      >
        <input {...getInputProps()} />

        {currentPageFile ? (
          <div className="space-y-4">
            {/* Preview */}
            {currentPageFile.file.type.startsWith("image/") ? (
              <div className="relative mx-auto w-32 h-32 rounded-lg overflow-hidden">
                <img
                  src={currentPageFile.preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="mx-auto w-32 h-32 bg-gray-800 rounded-lg flex items-center justify-center">
                <FileText className="w-12 h-12 text-gray-500" />
              </div>
            )}

            <div>
              <p className="text-white font-medium truncate max-w-xs mx-auto">
                {currentPageFile.file.name}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {(currentPageFile.file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Upload className="w-4 h-4" />
                Replace File
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(currentPageFile.id);
                }}
              >
                <X className="w-4 h-4" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-white font-medium">
              {isDragActive
                ? "Drop the file here"
                : "Drag & drop your file here"}
            </p>
            <p className="text-sm text-gray-400 mt-2">
              or <span className="text-purple-400 underline">browse</span> to
              choose a file
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Supported:{" "}
              {specificDocument.allowedFormats
                .map((f) => f.split("/")[1].toUpperCase())
                .join(", ")}{" "}
              • Max {specificDocument.maxSizeInMB}MB
            </p>
          </>
        )}
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 border border-red-800/50 rounded-lg p-3"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Uploaded Files Summary for Multi-page */}
      {specificDocument.requiresMultiplePages && uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm text-gray-400">
            Uploaded {uploadedFiles.length} of{" "}
            {specificDocument.requiredPages?.length} required pages
          </p>
          <div className="grid grid-cols-2 gap-2">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-2"
              >
                {getFileIcon(file.file)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{file.pageName}</p>
                  <p className="text-xs text-gray-500 truncate">
                    {file.file.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
