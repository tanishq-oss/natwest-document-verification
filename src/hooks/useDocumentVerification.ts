// src/hooks/useDocumentVerification.ts

import { useCallback } from "react";
import { useDocumentStore } from "../store/documentStore";
import { useSettingsStore } from "../store/settingsStore";
import { api } from "../services/api";
import { StageStatus, ProcessingStage } from "../types";

export const useDocumentVerification = () => {
  const {
    updateDocument,
    updateDocumentStage,
    setDocumentResult,
    processingStageTemplates,
  } = useDocumentStore();

  const processDocument = useCallback(
    async (documentId: string) => {
      const { continueOnFailure } = useSettingsStore.getState();

      const document = useDocumentStore
        .getState()
        .uploadedDocuments.find((d) => d.id === documentId);

      if (!document) {
        console.error("Document not found:", documentId);
        return;
      }

      console.log("Starting processing for document:", documentId);
      console.log("Continue on failure:", continueOnFailure);

      updateDocument(documentId, { status: "processing" });

      await new Promise((resolve) => setTimeout(resolve, 100));

      let hasError = false;

      for (const stage of document.processingStages) {
        console.log("Processing stage:", stage.name);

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
            hasError = true;

            // If NOT continue on failure, stop here
            if (!continueOnFailure) {
              updateDocument(documentId, { status: "error" });
              return;
            }
            // Otherwise, continue to next stage
          }
        } catch (error) {
          console.error("Stage processing failed:", error);
          updateDocumentStage(
            documentId,
            stage.id,
            "error",
            "Processing failed",
          );
          hasError = true;

          if (!continueOnFailure) {
            updateDocument(documentId, { status: "error" });
            return;
          }
        }
      }

      // All stages complete - get final result
      console.log("All stages complete, getting final result...");
      try {
        const result = await api.getDocumentResult(documentId);

        // If there was an error and we continued, mark it in result
        if (hasError) {
          result.overallStatus = "rejected";
          if (!result.errors.some((e) => e.code === "STAGE_FAILED")) {
            result.errors.push({
              code: "STAGE_FAILED",
              message: "One or more processing stages failed",
              details:
                "Document was processed with errors. Please review the stages for details.",
            });
          }
        }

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
      const { continueOnFailure } = useSettingsStore.getState();

      const document = useDocumentStore
        .getState()
        .uploadedDocuments.find((d) => d.id === documentId);

      if (!document) {
        console.error("Document not found for reprocessing:", documentId);
        return;
      }

      console.log("Reprocessing document:", documentId);

      // Get fresh stage templates
      const templates = useDocumentStore.getState().processingStageTemplates;

      // Create completely fresh stages from templates
      const freshStages: ProcessingStage[] = templates.map((template) => ({
        id: template.id,
        name: template.name,
        description: template.description,
        status: "pending" as StageStatus,
        message: undefined,
        details: undefined,
        startedAt: undefined,
        completedAt: undefined,
      }));

      // Update document with fresh stages and reset result
      updateDocument(documentId, {
        status: "processing",
        processingStages: freshStages,
        result: undefined,
      });

      // Wait for state to update
      await new Promise((resolve) => setTimeout(resolve, 300));

      let hasError = false;

      // Process each fresh stage
      for (const stage of freshStages) {
        console.log("Reprocessing stage:", stage.name);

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
            hasError = true;

            if (!continueOnFailure) {
              updateDocument(documentId, { status: "error" });
              return;
            }
          }
        } catch (error) {
          console.error("Stage processing failed:", error);
          updateDocumentStage(
            documentId,
            stage.id,
            "error",
            "Processing failed",
          );
          hasError = true;

          if (!continueOnFailure) {
            updateDocument(documentId, { status: "error" });
            return;
          }
        }
      }

      // Get final result
      console.log("Reprocessing complete, getting final result...");
      try {
        const result = await api.getDocumentResult(documentId);

        if (hasError) {
          result.overallStatus = "rejected";
          if (!result.errors.some((e) => e.code === "STAGE_FAILED")) {
            result.errors.push({
              code: "STAGE_FAILED",
              message: "One or more processing stages failed",
              details:
                "Document was processed with errors. Please review the stages for details.",
            });
          }
        }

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
