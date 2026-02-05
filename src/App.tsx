// src/App.tsx

import React from "react";
import { Header } from "./components/Header/Header";
import { DocumentUploadCard } from "./components/DocumentUpload/DocumentUploadCard";
import { DocumentResultCard } from "./components/Results/DocumentResultCard";
import { VerificationSummary } from "./components/Summary/VerificationSummary";
import { useInitialData } from "./hooks/useInitialData";
import { useDocumentVerification } from "./hooks/useDocumentVerification";
import { useDocumentStore } from "./store/documentStore";
import { Loader2, FileCheck } from "lucide-react";

function App() {
  useInitialData();
  const { processDocument, reprocessDocument } = useDocumentVerification();
  const { uploadedDocuments, isLoading, removeDocument } = useDocumentStore();

  const handleUploadComplete = (documentId: string) => {
    // Start processing immediately after upload
    processDocument(documentId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-purple-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Welcome Message when no documents */}
        {uploadedDocuments.length === 0 && (
          <div className="text-center mb-8 py-8">
            <div className="w-20 h-20 bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileCheck className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Welcome to Document Verification
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Upload your documents below to begin the verification process.
              We'll guide you through each step.
            </p>
          </div>
        )}

        {/* Summary - Show when there are documents */}
        {uploadedDocuments.length > 0 && <VerificationSummary />}

        {/* Uploaded/Processing Documents */}
        {uploadedDocuments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">
              Your Documents
            </h2>
            <div className="space-y-4">
              {uploadedDocuments.map((doc) => (
                <DocumentResultCard
                  key={doc.id}
                  document={doc}
                  onReprocess={reprocessDocument}
                  onDelete={removeDocument}
                />
              ))}
            </div>
          </div>
        )}

        {/* Upload New Document Card */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">
            {uploadedDocuments.length > 0
              ? "Upload Another Document"
              : "Upload Document"}
          </h2>
          <DocumentUploadCard onUploadComplete={handleUploadComplete} />
        </div>
      </main>
    </div>
  );
}

export default App;
