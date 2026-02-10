// src/components/Header/Header.tsx

import React from "react";
import { FileCheck, User, LogOut, Bell } from "lucide-react";
import { useDocumentStore } from "../../store/documentStore";
import { Badge } from "../ui/Badge";
import { ConnectionStatus } from "../ui/ConnectionStatus";
import { SettingsToggle } from "../ui/SettingsToggle";

export const Header: React.FC = () => {
  const { user, getVerificationSummary } = useDocumentStore();
  const summary = getVerificationSummary();

  return (
    <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-purple-600 rounded-lg">
              <FileCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">NatWest</h1>
              <p className="text-xs text-gray-400">Document Verification</p>
            </div>
          </div>

          {/* Center - Page Title */}
          <div className="hidden md:flex items-center gap-4">
            <h2 className="text-lg font-semibold text-white">
              Account Opening Verification
            </h2>
            {summary.totalDocuments > 0 && (
              <div className="flex items-center gap-2">
                <Badge variant="success">{summary.verified} Verified</Badge>
                {summary.warnings > 0 && (
                  <Badge variant="warning">{summary.warnings} Warnings</Badge>
                )}
                {summary.pending > 0 && (
                  <Badge variant="info">{summary.pending} Processing</Badge>
                )}
              </div>
            )}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Connection Status */}
            <ConnectionStatus />

            {/* Settings - NEW */}
            <SettingsToggle />

            {/* Notifications */}
            <button className="relative p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-400" />
              {summary.errors > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </button>

            {/* User Info */}
            {user && (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-700">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-white">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-gray-400">
                    App: {user.applicationId}
                  </p>
                </div>
                <div className="flex items-center justify-center w-9 h-9 bg-purple-600/20 border border-purple-500/30 rounded-full">
                  <User className="w-5 h-5 text-purple-400" />
                </div>
              </div>
            )}

            {/* Logout */}
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
              <LogOut className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
