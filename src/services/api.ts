// src/services/api.ts

import { mockInitialData, generateMockResult } from "../mocks/mockData";
import { InitialData, DocumentResult, StageStatus } from "../types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  fetchInitialData: async (): Promise<InitialData> => {
    await delay(800);
    return mockInitialData;
  },

  uploadDocument: async (file: File): Promise<{ uploadId: string }> => {
    await delay(1000);
    return { uploadId: `upload_${Date.now()}` };
  },

  // UPDATED: Higher chance of warnings/errors for testing
  pollStageUpdate: async (
    documentId: string,
    stageId: string,
  ): Promise<{ status: StageStatus; message?: string; details?: string }> => {
    // 2-3 seconds per stage
    await delay(2000 + Math.random() * 1000);

    const random = Math.random();
    let status: StageStatus = "success";
    let message: string | undefined;
    let details: string | undefined;

    // Stage-specific scenarios for realistic testing
    const stageScenarios: Record<
      string,
      {
        warningChance: number;
        errorChance: number;
        warnings: string[];
        errors: string[];
      }
    > = {
      ingestion: {
        warningChance: 0.2,
        errorChance: 0.05,
        warnings: [
          "File size is larger than recommended",
          "Slow upload detected",
        ],
        errors: ["Failed to upload file", "Connection timeout"],
      },
      extraction: {
        warningChance: 0.3,
        errorChance: 0.1,
        warnings: [
          "Some text could not be extracted clearly",
          "Low image resolution detected",
        ],
        errors: ["OCR engine failed", "Unsupported document format"],
      },
      classification: {
        warningChance: 0.15,
        errorChance: 0.05,
        warnings: [
          "Document type confidence is low",
          "Multiple document types detected",
        ],
        errors: ["Could not classify document", "Unknown document format"],
      },
      validation: {
        warningChance: 0.25,
        errorChance: 0.1,
        warnings: [
          "Some fields could not be validated",
          "Date format inconsistency",
        ],
        errors: ["Document validation failed", "Required fields missing"],
      },
      quality_check: {
        warningChance: 0.35,
        errorChance: 0.05,
        warnings: [
          "Document edges not fully visible",
          "Glare detected on document",
          "Image slightly blurred",
        ],
        errors: ["Document quality too low", "Cannot read document content"],
      },
      fraud_detection: {
        warningChance: 0.2,
        errorChance: 0.08,
        warnings: [
          "Minor font inconsistency detected",
          "Unusual pattern detected - manual review recommended",
        ],
        errors: [
          "Potential document tampering detected",
          "Security features not detected",
        ],
      },
      verification: {
        warningChance: 0.15,
        errorChance: 0.05,
        warnings: [
          "Partial data match with records",
          "Additional verification may be required",
        ],
        errors: ["Verification failed", "Data mismatch with records"],
      },
    };

    const scenario = stageScenarios[stageId] || {
      warningChance: 0.2,
      errorChance: 0.05,
      warnings: ["Processing completed with minor issues"],
      errors: ["Processing failed"],
    };

    // 5-10% error chance (reduced for better UX, but still testable)
    if (random < scenario.errorChance) {
      status = "error";
      message =
        scenario.errors[Math.floor(Math.random() * scenario.errors.length)];
      details =
        "Please try re-uploading the document or contact support if the issue persists.";
    }
    // 15-35% warning chance (high enough to test regularly)
    else if (random < scenario.errorChance + scenario.warningChance) {
      status = "warning";
      message =
        scenario.warnings[Math.floor(Math.random() * scenario.warnings.length)];
      details = "Processing continued but manual review may be required.";
    }

    return { status, message, details };
  },

  getDocumentResult: async (documentId: string): Promise<DocumentResult> => {
    await delay(1000);
    return generateMockResult();
  },

  reprocessDocument: async (documentId: string): Promise<void> => {
    await delay(1000);
  },

  deleteDocument: async (documentId: string): Promise<void> => {
    await delay(500);
  },
};
