// src/hooks/useDocumentVerification.ts

import { useCallback } from "react";
import { useDocumentStore } from "../store/documentStore";
import { api } from "../services/api";
import { StageStatus } from "../types";

export const useDocumentVerification = () => {
  const { updateDocument, updateDocumentStage, setDocumentResult } =
    useDocumentStore();

  // Use getState() to get fresh data instead of stale closure
  const processDocument = useCallback(
    async (documentId: string) => {
      // Get fresh state directly from store (not from stale closure)
      const document = useDocumentStore
        .getState()
        .uploadedDocuments.find((d) => d.id === documentId);

      if (!document) {
        console.error("Document not found:", documentId);
        return;
      }

      console.log("Starting processing for document:", documentId);

      // Update status to processing
      updateDocument(documentId, { status: "processing" });

      // Small delay to ensure UI updates
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Process each stage sequentially
      for (const stage of document.processingStages) {
        console.log("Processing stage:", stage.name);

        // Set current stage to processing
        updateDocumentStage(documentId, stage.id, "processing");

        try {
          // Poll for stage completion (this has built-in delay)
          const result = await api.pollStageUpdate(documentId, stage.id);

          console.log("Stage result:", stage.name, result.status);

          // Update stage with result
          updateDocumentStage(
            documentId,
            stage.id,
            result.status,
            result.message,
            result.details,
          );

          // If error, stop processing
          if (result.status === "error") {
            updateDocument(documentId, { status: "error" });
            return;
          }
        } catch (error) {
          console.error("Stage processing failed:", error);
          updateDocumentStage(
            documentId,
            stage.id,
            "error",
            "Processing failed",
          );
          updateDocument(documentId, { status: "error" });
          return;
        }
      }

      // All stages complete - get final result
      console.log("All stages complete, getting final result...");
      try {
        const result = await api.getDocumentResult(documentId);
        setDocumentResult(documentId, result);
        console.log("Document processing complete:", result.overallStatus);
      } catch (error) {
        console.error("Failed to get document result:", error);
        updateDocument(documentId, { status: "error" });
      }
    },
    [updateDocument, updateDocumentStage, setDocumentResult],
  );

  const reprocessDocument = useCallback(
    async (documentId: string) => {
      // Get fresh state directly from store
      const document = useDocumentStore
        .getState()
        .uploadedDocuments.find((d) => d.id === documentId);

      if (!document) {
        console.error("Document not found for reprocessing:", documentId);
        return;
      }

      console.log("Reprocessing document:", documentId);

      // Reset all stages to pending
      const resetStages = document.processingStages.map((stage) => ({
        ...stage,
        status: "pending" as StageStatus,
        message: undefined,
        details: undefined,
        completedAt: undefined,
      }));

      // Update document with reset stages
      updateDocument(documentId, {
        status: "processing",
        processingStages: resetStages,
        result: undefined,
      });

      // Wait for state to update
      await new Promise((resolve) => setTimeout(resolve, 200));

      // Now process each stage
      for (const stage of resetStages) {
        console.log("Processing stage:", stage.name);

        // Set current stage to processing
        updateDocumentStage(documentId, stage.id, "processing");

        try {
          const result = await api.pollStageUpdate(documentId, stage.id);

          console.log("Stage result:", stage.name, result.status);

          updateDocumentStage(
            documentId,
            stage.id,
            result.status,
            result.message,
            result.details,
          );

          if (result.status === "error") {
            updateDocument(documentId, { status: "error" });
            return;
          }
        } catch (error) {
          console.error("Stage processing failed:", error);
          updateDocumentStage(
            documentId,
            stage.id,
            "error",
            "Processing failed",
          );
          updateDocument(documentId, { status: "error" });
          return;
        }
      }

      // Get final result
      console.log("Reprocessing complete, getting final result...");
      try {
        const result = await api.getDocumentResult(documentId);
        setDocumentResult(documentId, result);
      } catch (error) {
        console.error("Failed to get document result:", error);
        updateDocument(documentId, { status: "error" });
      }
    },
    [updateDocument, updateDocumentStage, setDocumentResult],
  );

  return {
    processDocument,
    reprocessDocument,
  };
};
