export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};

export const truncateFileName = (
  fileName: string,
  maxLength: number = 25,
): string => {
  if (fileName.length <= maxLength) return fileName;
  const extension = fileName.split(".").pop();
  const name = fileName.substring(0, maxLength - (extension?.length || 0) - 4);
  return `${name}...${extension}`;
};
