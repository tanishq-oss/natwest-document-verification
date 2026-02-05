// src/store/documentStore.ts

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  User,
  DocumentType,
  UploadedDocument,
  ProcessingStageTemplate,
  ProcessingStage,
  DocumentResult,
  StageStatus,
  VerificationSummary,
} from "../types";

interface DocumentStore {
  // User data
  user: User | null;
  setUser: (user: User) => void;

  // Document types from API
  documentTypes: DocumentType[];
  setDocumentTypes: (types: DocumentType[]) => void;

  // Processing stage templates
  processingStageTemplates: ProcessingStageTemplate[];
  setProcessingStageTemplates: (templates: ProcessingStageTemplate[]) => void;

  // Uploaded documents
  uploadedDocuments: UploadedDocument[];
  addDocument: (document: UploadedDocument) => void;
  updateDocument: (
    documentId: string,
    updates: Partial<UploadedDocument>,
  ) => void;
  removeDocument: (documentId: string) => void;
  updateDocumentStage: (
    documentId: string,
    stageId: string,
    status: StageStatus,
    message?: string,
    details?: string,
  ) => void;
  setDocumentResult: (documentId: string, result: DocumentResult) => void;

  // UI State
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Computed
  getVerificationSummary: () => VerificationSummary;

  // Reset
  reset: () => void;
}

const initialState = {
  user: null,
  documentTypes: [],
  processingStageTemplates: [],
  uploadedDocuments: [],
  isLoading: true,
};

export const useDocumentStore = create<DocumentStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setUser: (user) => set({ user }),

      setDocumentTypes: (documentTypes) => set({ documentTypes }),

      setProcessingStageTemplates: (processingStageTemplates) =>
        set({ processingStageTemplates }),

      addDocument: (document) =>
        set((state) => ({
          uploadedDocuments: [...state.uploadedDocuments, document],
        })),

      updateDocument: (documentId, updates) =>
        set((state) => ({
          uploadedDocuments: state.uploadedDocuments.map((doc) =>
            doc.id === documentId ? { ...doc, ...updates } : doc,
          ),
        })),

      removeDocument: (documentId) =>
        set((state) => ({
          uploadedDocuments: state.uploadedDocuments.filter(
            (doc) => doc.id !== documentId,
          ),
        })),

      updateDocumentStage: (documentId, stageId, status, message, details) =>
        set((state) => ({
          uploadedDocuments: state.uploadedDocuments.map((doc) => {
            if (doc.id !== documentId) return doc;

            const updatedStages = doc.processingStages.map((stage) => {
              if (stage.id === stageId) {
                return {
                  ...stage,
                  status,
                  message,
                  details,
                  completedAt:
                    status !== "processing" && status !== "pending"
                      ? new Date()
                      : undefined,
                };
              }
              return stage;
            });

            return { ...doc, processingStages: updatedStages };
          }),
        })),

      setDocumentResult: (documentId, result) =>
        set((state) => ({
          uploadedDocuments: state.uploadedDocuments.map((doc) =>
            doc.id === documentId
              ? { ...doc, result, status: "completed" }
              : doc,
          ),
        })),

      setIsLoading: (isLoading) => set({ isLoading }),

      getVerificationSummary: () => {
        const docs = get().uploadedDocuments;
        return {
          totalDocuments: docs.length,
          verified: docs.filter((d) => d.result?.overallStatus === "verified")
            .length,
          warnings: docs.filter((d) => d.result?.overallStatus === "warning")
            .length,
          errors: docs.filter(
            (d) =>
              d.result?.overallStatus === "rejected" || d.status === "error",
          ).length,
          pending: docs.filter(
            (d) => d.status === "processing" || d.status === "uploaded",
          ).length,
        };
      },

      reset: () => set(initialState),
    }),
    {
      name: "natwest-document-verification",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        uploadedDocuments: state.uploadedDocuments,
      }),
    },
  ),
);
