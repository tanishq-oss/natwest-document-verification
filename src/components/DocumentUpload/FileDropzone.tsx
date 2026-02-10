// src/components/DocumentUpload/FileDropzone.tsx

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Upload,
  File,
  X,
  AlertCircle,
  Image,
  FileText,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SpecificDocument, UploadedFile } from "../../types";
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

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    multiple: false,
    noClick: false, // Allow click anywhere
    noKeyboard: false,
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

  // Calculate upload progress for multi-page
  const uploadProgress = specificDocument.requiresMultiplePages
    ? (uploadedFiles.length / (specificDocument.requiredPages?.length || 1)) *
      100
    : uploadedFiles.length > 0
      ? 100
      : 0;

  return (
    <div
      {...getRootProps()}
      className={`
        relative rounded-xl transition-all duration-300 cursor-pointer
        ${
          isDragActive
            ? "ring-2 ring-purple-500 ring-offset-2 ring-offset-gray-900"
            : ""
        }
      `}
    >
      <input {...getInputProps()} />

      {/* Drag Overlay - Shows when dragging over entire component */}
      <AnimatePresence>
        {isDragActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-purple-600/20 backdrop-blur-sm border-2 border-dashed border-purple-500 rounded-xl z-10 flex items-center justify-center"
          >
            <div className="text-center">
              <Upload className="w-12 h-12 text-purple-400 mx-auto mb-2" />
              <p className="text-lg font-medium text-purple-300">
                Drop your file here
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {/* Page Tabs for Multi-page Documents */}
        {specificDocument.requiresMultiplePages &&
          specificDocument.requiredPages && (
            <div className="flex gap-2 flex-wrap">
              {specificDocument.requiredPages.map((page, index) => {
                const hasFile = uploadedFiles.some((f) => f.pageId === page.id);
                const isActive = activePageId === page.id;

                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePageId(page.id);
                    }}
                    className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${
                      isActive
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-500/25"
                        : hasFile
                          ? "bg-green-900/30 text-green-400 border border-green-700/50"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                    }
                  `}
                  >
                    <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-xs">
                      {index + 1}
                    </span>
                    {page.name}
                    {hasFile && <CheckCircle className="w-4 h-4" />}
                  </button>
                );
              })}
            </div>
          )}

        {/* Upload Progress Bar for Multi-page */}
        {specificDocument.requiresMultiplePages && uploadedFiles.length > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Upload Progress</span>
              <span>
                {uploadedFiles.length} of{" "}
                {specificDocument.requiredPages?.length} pages
              </span>
            </div>
            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                className="h-full bg-gradient-to-r from-purple-500 to-green-500 rounded-full"
              />
            </div>
          </div>
        )}

        {/* Dropzone Area */}
        <div
          className={`
            relative border-2 border-dashed rounded-xl p-8 text-center transition-all
            ${
              isDragActive
                ? "border-purple-500 bg-purple-500/10"
                : error
                  ? "border-red-500 bg-red-500/5"
                  : currentPageFile
                    ? "border-green-500/50 bg-green-500/5"
                    : "border-gray-600 hover:border-purple-500/50 hover:bg-gray-800/50"
            }
          `}
        >
          {currentPageFile ? (
            <div className="space-y-4">
              {/* Preview */}
              {currentPageFile.file.type.startsWith("image/") ? (
                <div className="relative mx-auto w-40 h-40 rounded-lg overflow-hidden border border-gray-600">
                  <img
                    src={currentPageFile.preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
              ) : (
                <div className="mx-auto w-40 h-40 bg-gray-800 rounded-lg flex flex-col items-center justify-center border border-gray-600">
                  <FileText className="w-12 h-12 text-gray-500 mb-2" />
                  <span className="text-xs text-gray-400 uppercase">
                    {currentPageFile.file.name.split(".").pop()}
                  </span>
                </div>
              )}

              <div>
                <p className="text-white font-medium truncate max-w-xs mx-auto">
                  {currentPageFile.pageName || currentPageFile.file.name}
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  {currentPageFile.file.name} •{" "}
                  {(currentPageFile.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    open();
                  }}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Replace File
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(currentPageFile.id);
                  }}
                  className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                >
                  <X className="w-4 h-4 mr-2" />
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
                or{" "}
                <span className="text-purple-400 underline">
                  click anywhere
                </span>{" "}
                to browse
              </p>
              <p className="text-xs text-gray-500 mt-4">
                Supported:{" "}
                {specificDocument.allowedFormats
                  .map((f) => f.split("/")[1].toUpperCase())
                  .join(", ")}{" "}
                • Max {specificDocument.maxSizeInMB}MB
              </p>

              {specificDocument.requiresMultiplePages && activePageId && (
                <div className="mt-4 p-3 bg-purple-900/20 border border-purple-700/30 rounded-lg">
                  <p className="text-sm text-purple-300">
                    📄 Currently uploading:{" "}
                    <strong>
                      {
                        specificDocument.requiredPages?.find(
                          (p) => p.id === activePageId,
                        )?.name
                      }
                    </strong>
                  </p>
                </div>
              )}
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
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setError(null);
                }}
                className="ml-auto p-1 hover:bg-red-800/30 rounded"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Uploaded Files Summary for Multi-page */}
        {specificDocument.requiresMultiplePages && uploadedFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-300">
              Uploaded Files ({uploadedFiles.length}/
              {specificDocument.requiredPages?.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (file.pageId) setActivePageId(file.pageId);
                  }}
                  className={`
                    flex items-center gap-3 bg-gray-800/50 rounded-lg p-3 cursor-pointer
                    hover:bg-gray-800 transition-colors border
                    ${file.pageId === activePageId ? "border-purple-500" : "border-transparent"}
                  `}
                >
                  {/* Thumbnail */}
                  {file.file.type.startsWith("image/") ? (
                    <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
                      <img
                        src={file.preview}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded bg-gray-700 flex items-center justify-center flex-shrink-0">
                      {getFileIcon(file.file)}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">
                      {file.pageName}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {file.file.name}
                    </p>
                  </div>

                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
