"use client";

import { useState } from "react";
import { Upload, FileText, Image, Sheet } from "lucide-react";
import SearchInput from "@/components/ui/SearchInput";
import Badge from "@/components/ui/Badge";
import { documents, leads } from "@/lib/mock-data";

const typeOptions = ["All", "PDF", "Image", "Spreadsheet"];
const statusOptions = ["All", "Uploaded", "Processing", "Verified"];

function getFileIcon(type: string) {
  const lowerType = type.toLowerCase();
  if (lowerType.includes("image") || lowerType.includes("brand") || lowerType.includes("logo")) {
    return <Image className="h-8 w-8 text-purple-400" />;
  }
  if (lowerType.includes("financial") || lowerType.includes("tax") || lowerType.includes("sheet")) {
    return <Sheet className="h-8 w-8 text-green-400" />;
  }
  return <FileText className="h-8 w-8 text-blue-400" />;
}

function getDocumentStatus(docId: string): string {
  const index = parseInt(docId.replace("doc-", ""));
  if (index <= 3) return "Verified";
  if (index <= 5) return "Processing";
  return "Uploaded";
}

function getStatusVariant(status: string): "success" | "warning" | "info" {
  switch (status) {
    case "Verified":
      return "success";
    case "Processing":
      return "warning";
    default:
      return "info";
  }
}

function getLeadName(leadId?: string): string {
  if (!leadId) return "Unassigned";
  const lead = leads.find((l) => l.id === leadId);
  return lead ? lead.name : "Unknown";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function truncateFilename(name: string, maxLength: number = 28): string {
  if (name.length <= maxLength) return name;
  return name.slice(0, maxLength - 3) + "...";
}

function matchesTypeFilter(docType: string, filter: string): boolean {
  if (filter === "All") return true;
  const lowerType = docType.toLowerCase();
  switch (filter) {
    case "PDF":
      return lowerType.includes("legal") || lowerType.includes("identity") || lowerType.includes("business");
    case "Image":
      return lowerType.includes("image") || lowerType.includes("brand") || lowerType.includes("logo");
    case "Spreadsheet":
      return lowerType.includes("financial") || lowerType.includes("tax");
    default:
      return true;
  }
}

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      search === "" ||
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.uploadedBy.toLowerCase().includes(search.toLowerCase());

    const matchesType = matchesTypeFilter(doc.type, typeFilter);

    const docStatus = getDocumentStatus(doc.id);
    const matchesStatus =
      statusFilter === "All" || docStatus === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Document Center</h1>
          <p className="mt-1 text-white/60">
            Manage client documents and uploads
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-2xl bg-green-500 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-green-600 hover:scale-105">
          <Upload className="h-4 w-4" />
          Upload
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <SearchInput
          placeholder="Search documents by name or uploader..."
          value={search}
          onChange={setSearch}
        />
        <div className="flex flex-wrap gap-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none backdrop-blur-xl transition-all focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20"
          >
            {typeOptions.map((option) => (
              <option key={option} value={option} className="bg-dark-50 text-white">
                {option === "All" ? "Type: All" : option}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none backdrop-blur-xl transition-all focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option} className="bg-dark-50 text-white">
                {option === "All" ? "Status: All" : option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredDocuments.map((doc) => {
          const status = getDocumentStatus(doc.id);
          return (
            <div
              key={doc.id}
              className="glass-card p-5 transition-all duration-200 hover:border-green-500/30 hover:scale-[1.02]"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] border border-white/5">
                  {getFileIcon(doc.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className="text-sm font-medium text-white truncate"
                    title={doc.name}
                  >
                    {truncateFilename(doc.name)}
                  </h3>
                  <p className="text-xs text-gray-400 mt-0.5">{doc.type}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Uploaded</span>
                  <span className="text-white/80">{formatDate(doc.uploadedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Size</span>
                  <span className="text-white/80">{doc.size}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Status</span>
                  <Badge variant={getStatusVariant(status)}>{status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Lead</span>
                  <span className="text-white/80 truncate ml-2">
                    {getLeadName(doc.leadId)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredDocuments.length === 0 && (
        <div className="glass-card px-6 py-12 text-center text-sm text-gray-400">
          No documents found matching your filters.
        </div>
      )}

      {/* Upload History Table */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">Upload History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Filename
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Uploader
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-400">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {documents.map((doc) => {
                const status = getDocumentStatus(doc.id);
                return (
                  <tr
                    key={doc.id}
                    className="transition-all duration-200 hover:bg-white/5"
                  >
                    <td className="px-6 py-3 text-sm text-white">
                      {doc.name}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-400">
                      {doc.uploadedBy}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-400">
                      {formatDate(doc.uploadedAt)}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-400">
                      {doc.size}
                    </td>
                    <td className="px-6 py-3">
                      <Badge variant={getStatusVariant(status)}>{status}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
