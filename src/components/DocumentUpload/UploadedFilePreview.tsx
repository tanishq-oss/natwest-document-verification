import React from "react";
import { FileText, Image, X, Eye } from "lucide-react";
import { UploadedFile } from "../../types";

interface UploadedFilePreviewProps {
  file: UploadedFile;
  onRemove: (fileId: string) => void;
  onPreview?: (file: UploadedFile) => void;
}

export const UploadedFilePreview: React.FC<UploadedFilePreviewProps> = ({
  file,
  onRemove,
  onPreview,
}) => {
  const isImage = file.file.type.startsWith("image/");
  const fileSize = (file.file.size / 1024 / 1024).toFixed(2);

  return (
    <div className="relative group bg-gray-800/50 border border-gray-700 rounded-lg p-3 flex items-center gap-3">
      {/* Thumbnail */}
      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-900 flex items-center justify-center">
        {isImage ? (
          <img
            src={file.preview}
            alt={file.file.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <FileText className="w-6 h-6 text-blue-400" />
        )}
      </div>

      {/* File Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-white font-medium truncate">
          {file.pageName || file.file.name}
        </p>
        <p className="text-xs text-gray-400">
          {file.file.name} • {fileSize} MB
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {onPreview && (
          <button
            onClick={() => onPreview(file)}
            className="p-1.5 hover:bg-gray-700 rounded-lg transition-colors"
            title="Preview"
          >
            <Eye className="w-4 h-4 text-gray-400" />
          </button>
        )}
        <button
          onClick={() => onRemove(file.id)}
          className="p-1.5 hover:bg-red-900/50 rounded-lg transition-colors"
          title="Remove"
        >
          <X className="w-4 h-4 text-red-400" />
        </button>
      </div>

      {/* Page Badge */}
      {file.pageName && (
        <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-purple-600 text-white text-xs rounded-full">
          {file.pageName}
        </div>
      )}
    </div>
  );
};
