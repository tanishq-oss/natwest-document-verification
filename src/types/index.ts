// src/types/index.ts

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  applicationId: string;
}

export interface DocumentType {
  id: string;
  name: string;
  description: string;
  icon: string;
  requiredDocuments: SpecificDocument[];
}

export interface SpecificDocument {
  id: string;
  name: string;
  description: string;
  allowedFormats: string[];
  maxSizeInMB: number;
  requiresMultiplePages: boolean;
  requiredPages?: PageRequirement[];
}

export interface PageRequirement {
  id: string;
  name: string;
  description: string;
}

export interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  pageId?: string;
  pageName?: string;
}

export interface UploadedDocument {
  id: string;
  documentTypeId: string;
  documentTypeName: string;
  specificDocumentId: string;
  specificDocumentName: string;
  files: UploadedFile[];
  status: DocumentStatus;
  processingStages: ProcessingStage[];
  result?: DocumentResult;
  uploadedAt: Date;
}

export type DocumentStatus =
  | "uploading"
  | "uploaded"
  | "processing"
  | "completed"
  | "error";

export interface ProcessingStage {
  id: string;
  name: string;
  description: string;
  status: StageStatus;
  message?: string;
  details?: string;
  startedAt?: Date;
  completedAt?: Date;
}

export type StageStatus =
  | "pending"
  | "processing"
  | "success"
  | "warning"
  | "error";

export interface DocumentResult {
  qualityScore: number;
  authenticityScore: number;
  overallStatus: "verified" | "warning" | "rejected";
  warnings: ResultWarning[];
  errors: ResultError[];
  extractedData: ExtractedDataField[];
}

export interface ResultWarning {
  code: string;
  message: string;
  details: string;
}

export interface ResultError {
  code: string;
  message: string;
  details: string;
}

export interface ExtractedDataField {
  fieldName: string;
  fieldLabel: string;
  extractedValue: string;
  actualValue?: string;
  confidence: number;
  isSensitive: boolean;
}

export interface InitialData {
  user: User;
  documentTypes: DocumentType[];
  processingStageTemplates: ProcessingStageTemplate[];
}

export interface ProcessingStageTemplate {
  id: string;
  name: string;
  description: string;
  order: number;
}

export interface VerificationSummary {
  totalDocuments: number;
  verified: number;
  warnings: number;
  errors: number;
  pending: number;
}
